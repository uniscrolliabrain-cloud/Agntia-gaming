"""Sube un muñeco a un vehículo: lleva manos, pies y asiento a sus puntos y hace el movimiento de ir en marcha.
Uso: blender -b -P montar.py -- muneco.glb vehiculo.glb salida.glb [--sin-fotos]"""
import json, math, os, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from casa import *
FASES = 24   # fotogramas del ciclo

def main():
    a = argumentos()
    if len(a) < 3: sys.exit(__doc__)
    limpiar(); esc = bpy.context.scene
    bpy.ops.import_scene.gltf(filepath=os.path.abspath(a[0])); mu = next((o for o in bpy.data.objects if o.type == "ARMATURE"), None)
    if not mu or "pelvis" not in mu.data.bones: sys.exit("El muñeco no lleva el esqueleto de la casa")
    antes = set(bpy.data.objects); bpy.ops.import_scene.gltf(filepath=os.path.abspath(a[1])); veh = {o.name.split(".")[0]: o for o in bpy.data.objects if o not in antes}
    raiz = next((o for o in veh.values() if "manejo" in o), None)
    if not raiz: sys.exit("Ese archivo no es un vehículo del estudio: hazlo con vehiculo.py")
    tipo = json.loads(raiz["manejo"])["tipo"]
    for o in veh.values(): o.rotation_mode = "XYZ"
    B, MT = mu.data.bones, mu.matrix_world.copy(); rt = {b.name: MT.to_quaternion() @ b.matrix_local.to_quaternion() for b in B}; ht = {b.name: MT @ b.head_local for b in B}
    alto = max((o.matrix_world @ v.co).z for o in bpy.data.objects if o.type == "MESH" and o.parent == mu for v in o.data.vertices)
    def P(n): return veh[n].matrix_world.translation.copy()
    def largo(x, y): return (ht[x] - ht[y]).length
    sent = "asiento" in veh; suela = ht["foot_l"].z
    # El vehículo se ajusta a la talla: que el pie llegue al pedal con la rodilla algo doblada.
    if sent:
        pie = min((P("pie_izq"), P("pie_der")), key=lambda v: v.z); alc = largo("thigh_l", "calf_l") + largo("calf_l", "foot_l")
        hueco = (P("asiento") + Vector((0, 0, .06)) - pie).length; k = min(1.25, max(.45, alc * .97 / max(.01, hueco - suela * .6)))
    else: k = alto / 1.75
    raiz.scale = [x * k for x in raiz.scale]; bpy.context.view_layer.update()
    mu.animation_data_create(); mu.animation_data.action = bpy.data.actions.new(f"{tipo}-marcha")
    for b in mu.pose.bones: b.rotation_mode = "QUATERNION"
    fallo, previo = {}, {}
    def dos(quat, ini, l1, l2, meta, codo):
        """Dobla dos huesos para que la punta llegue a la meta. `codo`: hacia dónde dobla."""
        d = meta - ini; D = min(d.length, (l1 + l2) * .999); u = d.normalized(); c = max(-1, min(1, (l1 * l1 + D * D - l2 * l2) / (2 * l1 * D)))
        lado = (codo - u * codo.dot(u)).normalized(); m = ini + u * l1 * c + lado * l1 * math.sqrt(1 - c * c)
        return m, ini + u * D
    for i in range(FASES + 1):
        esc.frame_set(i + 1); f = i / FASES * math.tau
        if "pedales" in veh: veh["pedales"].rotation_euler.x = f; veh["pedales"].keyframe_insert("rotation_euler", index=0)
        for n, o in veh.items():
            if n.startswith("rueda"): o.rotation_euler.x = f * (2 if tipo == "bici" else 3); o.keyframe_insert("rotation_euler", index=0)
        bpy.context.view_layer.update()
        q = {}; lat = math.radians(3 * math.sin(f)); cad_alto = ht["pelvis"].z - ht["thigh_l"].z
        inclina = {"skate": 14, "patinete": 6, "bici": 24, "moto": 20, "quad": 12}[tipo]
        giro_cuerpo = Quaternion((0, 0, 1), math.radians(-62)) if tipo == "skate" else Quaternion()   # el skate se lleva de lado
        if sent: pel = P("asiento") + Vector((0, 0, .1 * alto / 1.75))
        else:
            m = (P("pie_izq") + P("pie_der")) / 2; pierna = largo("thigh_l", "calf_l") + largo("calf_l", "foot_l"); pel = Vector((0, m.y, m.z + suela + pierna * (.9 + .015 * math.sin(f * 2))))
            if tipo == "skate": pel.x += .02
        q["pelvis"] = giro_cuerpo @ Quaternion((1, 0, 0), math.radians(inclina * .35)) @ Quaternion((0, 1, 0), lat) @ rt["pelvis"]
        esp = giro_cuerpo @ Quaternion((1, 0, 0), math.radians(inclina)); q |= {n: esp @ rt[n] for n in ("spine_01", "spine_02", "spine_03")}
        mira = Quaternion((0, 0, 1), math.radians(-12)) if tipo == "skate" else Quaternion(); q["neck_01"] = q["Head"] = None
        pos = {"pelvis": pel}
        def puesto(n):    # dónde cae un hueso con los giros que ya hay
            if n in pos: return pos[n]
            p = B[n].parent.name; pos[n] = puesto(p) + (q.get(p) or heredar(p)) @ (rt[p].inverted() @ (ht[n] - ht[p])); return pos[n]
        def heredar(n):
            p = B[n].parent
            if not p: return rt[n]
            return (q.get(p.name) or heredar(p.name)) @ rt[p.name].inverted() @ rt[n]
        q["neck_01"] = mira @ rt["neck_01"]; q["Head"] = mira @ rt["Head"]
        for l, s, na in (("l", 1, "izq"), ("r", -1, "der")):
            ini = puesto(f"thigh_{l}"); meta = P(f"pie_{na}") + Vector((0, .02, suela))
            fr = giro_cuerpo @ Vector((s * (.35 if tipo in ("skate", "quad", "moto") else .08), -1, 0))
            r, fin = dos(q, ini, largo(f"thigh_{l}", f"calf_{l}"), largo(f"calf_{l}", f"foot_{l}"), meta, fr); fallo[f"pie_{na}"] = max(fallo.get(f"pie_{na}", 0), (fin - meta).length)
            for h, x, y in ((f"thigh_{l}", ini, r), (f"calf_{l}", r, fin)):
                hj = "calf" if h[0] == "t" else "foot"; q[h] = giro_cuerpo @ ((giro_cuerpo.inverted() @ (y - x))) .rotation_difference(Vector((0, 0, 1))).inverted() @ (ht[f"{hj}_{l}"] - ht[h]).rotation_difference(Vector((0, 0, 1))) @ rt[h]
            q[f"foot_{l}"] = giro_cuerpo @ rt[f"foot_{l}"]
            ini = puesto(f"upperarm_{l}")
            if f"mano_{na}" in veh:
                meta = P(f"mano_{na}"); al = largo(f"hand_{l}", f"lowerarm_{l}") + .09 * alto / 1.75     # la palma, no la muñeca
                r, fin = dos(q, ini, largo(f"upperarm_{l}", f"lowerarm_{l}"), al, meta, Vector((s * .8, .3, -.6))); fallo[f"mano_{na}"] = max(fallo.get(f"mano_{na}", 0), (fin - meta).length)
            else:
                abre = Vector((s * .8, 0, -.45 + .12 * math.sin(f + s))); L1, L2 = largo(f"upperarm_{l}", f"lowerarm_{l}"), largo(f"hand_{l}", f"lowerarm_{l}")
                ab = giro_cuerpo @ abre.normalized(); r = ini + ab * L1; fin = r + (ab + giro_cuerpo @ Vector((0, -.45, .1))).normalized() * L2
            for h, x, y, hj in ((f"upperarm_{l}", ini, r, "lowerarm"), (f"lowerarm_{l}", r, fin, "hand")):
                q[h] = (ht[f"{hj}_{l}"] - ht[h]).rotation_difference(y - x) @ rt[h]
            q[f"hand_{l}"] = q[f"lowerarm_{l}"] @ rt[f"lowerarm_{l}"].inverted() @ rt[f"hand_{l}"]
        for b in B:
            n = b.name; p = b.parent; base = ((q.get(p.name) or heredar(p.name)) @ rt[p.name].inverted() if p else Quaternion()) @ rt[n]; loc = base.inverted() @ (q.get(n) or heredar(n))
            if n in previo and previo[n].dot(loc) < 0: loc = -loc
            previo[n] = loc; mu.pose.bones[n].rotation_quaternion = loc; mu.pose.bones[n].keyframe_insert("rotation_quaternion")
        mu.pose.bones["pelvis"].location = rt["pelvis"].inverted() @ (pel - ht["pelvis"]); mu.pose.bones["pelvis"].keyframe_insert("location")
    esc.frame_start, esc.frame_end = 1, FASES + 1; base = os.path.splitext(os.path.abspath(a[2]))[0]
    if "--sin-fotos" not in a:
        fs = []; m = Vector((0, 0, alto * .55)); d = alto * 2.1
        for n, (c, g) in enumerate(((1, 30), (1, 90), (13, 90), (7, 215))):
            esc.frame_set(c); r = math.radians(g); fs.append(f"{base}-{n}.png"); foto(fs[-1], m, m + Vector((math.sin(r) * d, -math.cos(r) * d, alto * .3)), tam=(420, 460))
        hoja(fs, base + ".png", 4); [os.remove(x) for x in fs]
    for o in [o for o in bpy.data.objects if o.type == "MESH" and o.parent == mu]: bpy.data.objects.remove(o)
    for o in list(veh.values()): bpy.data.objects.remove(o)
    for x in [x for x in bpy.data.actions if x != mu.animation_data.action]: bpy.data.actions.remove(x)
    exportar(os.path.abspath(a[2]), True, export_animation_mode="ACTIONS", export_force_sampling=True)
    print(json.dumps({"movimiento": f"{tipo}-marcha", "escala_del_vehiculo": round(k, 2), "no_llega_cm": {n: round(v * 100, 1) for n, v in fallo.items() if v > .015}}, ensure_ascii=False))
main()
