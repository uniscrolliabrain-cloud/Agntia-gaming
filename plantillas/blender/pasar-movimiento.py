"""Pasa un movimiento de otro esqueleto a un muñeco de la casa y lo mide.
Uso: blender -b -P pasar-movimiento.py -- muneco.glb origen.(glb|bvh|fbx) salida.glb [opciones]
  --accion NOMBRE     cuál, si el archivo trae varias (sin esto y con varias, las lista)
  --abrir GRADOS      separa los brazos del cuerpo (10)
  --bucle             busca el mejor corte y lo deja sin salto
  --en-sitio          quita el avance y apunta la velocidad
  --desde N --hasta N recorta, en fotogramas del original
  --fotos             saca una tira de 8 posturas"""
import json, math, os, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from casa import *

def lado(n): return {"l": ("l", "L", "Left"), "r": ("r", "R", "Right")}[n]
NUESTROS = ["pelvis", "spine_01", "spine_03", "neck_01", "Head"] + [f"{h}_{l}" for l in "lr" for h in ("clavicle", "upperarm", "lowerarm", "hand", "thigh", "calf", "foot", "ball")]
def nombres():
    """Cada hueso nuestro, con sus nombres en las demás fuentes: Quaternius, KayKit, CMU, Kimodo (SOMA) y Mixamo."""
    t = {"pelvis": ["pelvis", "hips"], "spine_01": ["spine_01", "spine", "lowerback", "spine1"], "spine_03": ["spine_03", "chest", "spine2", "spine1", "spine_02"], "neck_01": ["neck_01", "neck", "neck1"], "Head": ["head"]}
    for l, largo in (("l", "left"), ("r", "right")):
        t |= {f"clavicle_{l}": [f"clavicle_{l}", f"{largo}shoulder"], f"upperarm_{l}": [f"upperarm_{l}", f"upperarm.{l}", f"{largo}arm"], f"lowerarm_{l}": [f"lowerarm_{l}", f"lowerarm.{l}", f"{largo}forearm"], f"hand_{l}": [f"hand_{l}", f"wrist.{l}", f"hand.{l}", f"{largo}hand"],
              f"thigh_{l}": [f"thigh_{l}", f"upperleg.{l}", f"{largo}upleg", f"{largo}leg"], f"calf_{l}": [f"calf_{l}", f"lowerleg.{l}", f"{largo}shin", f"{largo}leg"], f"foot_{l}": [f"foot_{l}", f"foot.{l}", f"{largo}foot"], f"ball_{l}": [f"ball_{l}", f"toes.{l}", f"{largo}toebase", f"{largo}toe"]}
    return t
HIJO = {"pelvis": "spine_01", "spine_01": "spine_03", "spine_03": "neck_01", "neck_01": "Head"} | {f"{a}_{l}": f"{b}_{l}" for l in "lr" for a, b in (("clavicle", "upperarm"), ("upperarm", "lowerarm"), ("lowerarm", "hand"), ("thigh", "calf"), ("calf", "foot"), ("foot", "ball"))}

def opcion(a, n, d=None):
    return a[a.index(n) + 1] if n in a else d

def cargar(ruta):
    antes = set(bpy.data.objects); ext = ruta.lower().rsplit(".", 1)[-1]
    if ext == "bvh": bpy.ops.import_anim.bvh(filepath=ruta, use_fps_scale=False, update_scene_fps=True, update_scene_duration=True)
    elif ext == "fbx": bpy.ops.import_scene.fbx(filepath=ruta)
    else: bpy.ops.import_scene.gltf(filepath=ruta)
    nuevos = [o for o in bpy.data.objects if o not in antes]
    return next((o for o in nuevos if o.type == "ARMATURE"), None), nuevos, ext

def main():
    a = argumentos()
    if len(a) < 3: sys.exit(__doc__)
    limpiar(); esc = bpy.context.scene
    mu, _, _ = cargar(os.path.abspath(a[0]))
    if not mu or "pelvis" not in mu.data.bones: sys.exit("El muñeco no lleva el esqueleto de la casa: hazlo con muneco.py")
    propias = set(bpy.data.actions); src, cosas, ext = cargar(os.path.abspath(a[1]))
    if not src: sys.exit("El origen no trae esqueleto")
    fps = esc.render.fps / esc.render.fps_base
    acc = [x for x in bpy.data.actions if x not in propias]; quiero = opcion(a, "--accion")
    if quiero:
        act = next((x for x in acc if x.name.lower() == quiero.lower()), None) or next((x for x in acc if quiero.lower() in x.name.lower()), None)
        if not act: sys.exit(f"No está «{quiero}». Hay: {', '.join(x.name for x in acc)}")
    elif len(acc) == 1: act = acc[0]
    else: sys.exit("Trae varias; elige una con --accion: " + ", ".join(x.name for x in acc))
    src.animation_data_create()
    for t in src.animation_data.nla_tracks: t.mute = True
    src.animation_data.action = act
    if act.slots: src.animation_data.action_slot = act.slots[0]
    bajos = {}
    for b in src.data.bones: bajos.setdefault(b.name.lower().replace("mixamorig:", ""), b.name)
    mapa, usados = {}, set()
    t = nombres()
    # «leftleg» es muslo en unas fuentes y pierna en otras
    for l, largo in (("l", "left"), ("r", "right")):
        if f"{largo}upleg" in bajos: t[f"thigh_{l}"] = [f"{largo}upleg"]
    for n in NUESTROS:
        for c in t[n]:
            if c in bajos and bajos[c] not in usados: mapa[n] = bajos[c]; usados.add(bajos[c]); break
    faltan = [n for n in ("pelvis", "spine_03", "Head", "upperarm_l", "lowerarm_l", "thigh_l", "calf_l", "foot_l", "upperarm_r", "lowerarm_r", "thigh_r", "calf_r", "foot_r") if n not in mapa]
    if faltan: sys.exit(f"No reconozco estos huesos en el origen: {', '.join(faltan)}. Los suyos: {', '.join(bajos.values())}")
    ini, fin = act.frame_range; ini, fin = int(opcion(a, "--desde", ini)), int(opcion(a, "--hasta", fin))
    if ext == "bvh" and "--desde" not in a: ini += 1     # el primero es la postura en T
    paso = max(1, round(fps / 30)); cuadros = list(range(ini, fin + 1, paso))
    # Descanso de los dos, en el mundo
    MS, MT = src.matrix_world.copy(), mu.matrix_world.copy()
    rs = {n: MS.to_quaternion() @ src.data.bones[m].matrix_local.to_quaternion() for n, m in mapa.items()}
    rt = {b.name: MT.to_quaternion() @ b.matrix_local.to_quaternion() for b in mu.data.bones}
    hs = {n: MS @ src.data.bones[m].head_local for n, m in mapa.items()}; ht = {b.name: MT @ b.head_local for b in mu.data.bones}
    ajuste = {}
    for n in mapa:
        h = HIJO.get(n)
        while h and h not in mapa: h = HIJO.get(h)
        if h and n.split("_")[0] not in ("pelvis", "clavicle", "foot"):
            ajuste[n] = (ht[h] - ht[n]).rotation_difference(hs[h] - hs[n])
    for l in "lr":
        if f"hand_{l}" in mapa: ajuste[f"hand_{l}"] = ajuste[f"lowerarm_{l}"]
    pierna = lambda h: sum((h[f"{x}_l"] - h[f"{y}_l"]).length for x, y in (("thigh", "calf"), ("calf", "foot")))
    k = pierna(ht) / pierna(hs)                          # nuestras piernas entre las suyas
    abrir = math.radians(float(opcion(a, "--abrir", 10)))
    # 1 · leer el original
    leido = []
    for c in cuadros:
        esc.frame_set(c); M = src.matrix_world
        giro = {n: (M @ src.pose.bones[m].matrix).to_quaternion() @ rs[n].inverted() for n, m in mapa.items()}
        leido.append((M @ src.pose.bones[mapa["pelvis"]].head, giro))
    # que salga mirando a -Y y desde el centro
    q0 = leido[0][1]["pelvis"]; f0 = q0 @ Vector((0, -1, 0)); gira = Quaternion((0, 0, 1), -math.atan2(f0.x, -f0.y))
    p0 = Vector((leido[0][0].x, leido[0][0].y, 0)); leido = [(gira @ (p - p0), {n: gira @ q for n, q in g.items()}) for p, g in leido]
    # 2 · bucle
    aviso = {}
    if "--bucle" in a and len(leido) > 20:
        clave = [n for n in mapa if n.split("_")[0] in ("upperarm", "lowerarm", "thigh", "calf", "spine")]
        def dist(i, j): return sum(leido[i][1][n].rotation_difference(leido[j][1][n]).angle ** 2 for n in clave) + 4 * ((leido[i][0].z - leido[j][0].z) * k) ** 2
        minimo, N = 18, len(leido); salto = max(1, N // 160); mejor = None
        lejos = sorted(max(dist(i, j) for j in range(0, N, max(1, N // 40))) for i in range(0, N, max(1, N // 40)))
        hace_falta = lejos[len(lejos) // 2] * .35         # un trozo parado no es un bucle: tiene que moverse
        for i in range(0, N - minimo, salto):
            viaje = 0
            for j in range(i + 1, min(N, i + 150), salto):
                ida = dist(i, j); viaje = max(viaje, ida)
                if j - i < minimo or viaje < hace_falta: continue
                d = ida + dist(max(0, i - 1), j - 1)
                if mejor is None or d < mejor[0]: mejor = (d, i, j)
        if mejor is None: sys.exit("No encuentro un trozo que se repita: recorta con --desde y --hasta, o quita --bucle")
        d, i, j = mejor; aviso["bucle"] = {"desde": cuadros[i], "hasta": cuadros[j], "parecido": round(math.degrees(math.sqrt(d / 2 / len(clave))), 1)}
        mez = min(8, (j - i) // 3); trozo = leido[i:j + 1]; fuera = trozo[-1][0] - trozo[0][0]
        for m in range(mez):                              # el final se va pareciendo al principio
            w = (m + 1) / mez; w = w * w * (3 - 2 * w); x = len(trozo) - mez + m; ref = i - (mez - 1 - m)
            if ref < 0: ref = i
            p, g = trozo[x]; rp, rg = leido[ref]
            trozo[x] = (Vector((p.x, p.y, p.z + (rp.z - p.z) * w)), {n: q.slerp(rg[n] if q.dot(rg[n]) >= 0 else -rg[n], w) for n, q in g.items()})
        leido = trozo
    T = max(1e-6, (len(leido) - 1) / 30); av = leido[-1][0] - leido[0][0]; rapidez = math.hypot(av.x, av.y) * k / T
    if "--en-sitio" in a: leido = [(Vector((p.x - av.x * i / max(1, len(leido) - 1), p.y - av.y * i / max(1, len(leido) - 1), p.z)), g) for i, (p, g) in enumerate(leido)]
    # 3 · escribir en el nuestro
    esc.render.fps, esc.render.fps_base = 30, 1.0
    for x in list(cosas): bpy.data.objects.remove(x)
    for x in list(bpy.data.actions): bpy.data.actions.remove(x)
    nombre = os.path.splitext(os.path.basename(a[2]))[0]; nueva = bpy.data.actions.new(nombre)
    mu.animation_data_create(); mu.animation_data.action = nueva
    orden = [b.name for b in mu.data.bones]; Rm = MT.to_quaternion()
    for b in mu.pose.bones: b.rotation_mode = "QUATERNION"
    antes, pies, alturas = {}, {"l": [], "r": []}, []
    for i, (p, g) in enumerate(leido):
        esc.frame_set(i + 1); mundo = {}; pecho = g.get("spine_03", g["pelvis"])
        for n in orden:
            padre = mu.data.bones[n].parent; qp = mundo[padre.name] if padre else Rm
            hereda = qp @ (rt[padre.name].inverted() if padre else Rm.inverted()) @ rt[n]
            if n in g:
                q = g[n] @ ajuste.get(n, Quaternion()) @ rt[n]
                if n.startswith(("upperarm", "lowerarm", "hand")):
                    s = -1 if n.endswith("_l") else 1; q = Quaternion(pecho @ Vector((0, 1, 0)), s * abrir) @ q
            else: q = hereda
            mundo[n] = q; loc = hereda.inverted() @ q
            if n in antes and antes[n].dot(loc) < 0: loc = -loc
            antes[n] = loc; pb = mu.pose.bones[n]; pb.rotation_quaternion = loc; pb.keyframe_insert("rotation_quaternion")
        pb = mu.pose.bones["pelvis"]; destino = Vector((p.x * k, p.y * k, p.z * k)); pb.location = rt["pelvis"].inverted() @ (destino - ht["pelvis"]); bpy.context.view_layer.update()
        ys = {l: MT @ mu.pose.bones[f"foot_{l}"].head for l in "lr"}; alturas.append(min(v.z for v in ys.values())); [pies[l].append(v) for l, v in ys.items()]
    # el pie más bajo pisa el suelo
    baja = sorted(alturas)[max(0, len(alturas) // 20)] - ht["foot_l"].z
    for i, (p, g) in enumerate(leido):
        esc.frame_set(i + 1); destino = Vector((p.x * k, p.y * k, p.z * k - baja)); mu.pose.bones["pelvis"].location = rt["pelvis"].inverted() @ (destino - ht["pelvis"]); mu.pose.bones["pelvis"].keyframe_insert("location")
    esc.frame_start, esc.frame_end = 1, len(leido); esc.frame_set(1)
    if "--en-sitio" not in a and rapidez > .2:
        res = []
        for l in "lr":
            v = pies[l]
            for i in range(1, len(v)):
                if v[i].z - baja < ht["foot_l"].z + .025 and v[i-1].z - baja < ht["foot_l"].z + .025: res.append(math.hypot(v[i].x - v[i-1].x, v[i].y - v[i-1].y))
        if res: aviso["resbalon_cm_por_fotograma"] = round(100 * sum(res) / len(res), 2)
    if "--fotos" in a:
        fs = []; H = max(v.z for o in bpy.data.objects if o.type == "MESH" for v in (o.matrix_world @ w.co for w in o.data.vertices)); base = os.path.splitext(os.path.abspath(a[2]))[0]
        for i in range(8):
            esc.frame_set(1 + round(i * (len(leido) - 1) / (8 if "--bucle" in a else 7))); c = MT @ mu.pose.bones["pelvis"].head; c = Vector((c.x, c.y, H * .5)); fs.append(f"{base}-{i}.png"); foto(fs[-1], c, c + Vector((H * 1.9, -H * 1.9, H * .25)), tam=(300, 360), muestras=8)
        hoja(fs, base + ".png", 8); [os.remove(x) for x in fs]
    # solo esqueleto y movimiento: el cuerpo ya lo tiene el juego
    for o in [o for o in bpy.data.objects if o.type == "MESH"]: bpy.data.objects.remove(o)
    exportar(os.path.abspath(a[2]), True, export_animation_mode="ACTIONS", export_force_sampling=True, export_optimize_animation_size=True, export_frame_range=False)
    print(json.dumps({"movimiento": nombre, "segundos": round(T, 2), "fotogramas": len(leido), "velocidad_m_s": round(rapidez, 2), "huesos": len(mapa), **aviso}, ensure_ascii=False))
main()
