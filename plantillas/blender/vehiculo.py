"""Hace un vehículo con sus ruedas sueltas, su manillar y los puntos donde van manos, pies y asiento.
Uso: blender -b -P vehiculo.py -- ficha.json carpeta [--sin-fotos]     tipos: skate patinete bici moto quad"""
import json, math, os, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from casa import *
COLORES = {"cuerpo": "#E4572E", "detalle": "#F4F1EA", "metal": "#8D99AE", "goma": "#2B2D33", "asiento": "#3B3B45", "luz": "#FFF3C4"}
MANEJO = {"skate": dict(velocidad=6, aceleracion=3, freno=5, giro=100, inclina=18, salto=.7), "patinete": dict(velocidad=6.5, aceleracion=3.5, freno=6, giro=110, inclina=14, salto=.4),
          "bici": dict(velocidad=9, aceleracion=3.5, freno=7, giro=85, inclina=22, salto=.3), "moto": dict(velocidad=20, aceleracion=8, freno=11, giro=70, inclina=30, salto=0), "quad": dict(velocidad=15, aceleracion=7, freno=9, giro=80, inclina=6, salto=0)}

def hacer(f):
    limpiar(); t = f["tipo"]
    if t not in MANEJO: sys.exit(f"tipo «{t}» no existe. Hay: {', '.join(MANEJO)}")
    M = {n: material(n, c, {"metal": .35, "luz": .3}.get(n, .7), .6 if n == "metal" else 0, 1.5 if n == "luz" else 0) for n, c in {**COLORES, **f.get("colores", {})}.items()}
    c, d, me, g, a, l = (M[x] for x in ("cuerpo", "detalle", "metal", "goma", "asiento", "luz"))
    raiz = bpy.data.objects.new(f["nombre"], None); bpy.context.scene.collection.objects.link(raiz)
    cu, dr, rs, pt = [], [], [], {}; giro = None
    def R(n, x, y, r, w): rs.append((rueda(n, (x, y, r), r * 2, w, g, me), y < 0))
    if t == "skate":
        cu += [bloque("tabla", (.22, .56, .025), (0, 0, .125), c, .012), bloque("proa", (.22, .15, .025), (0, -.33, .147), c, .012, (-17, 0, 0)), bloque("popa", (.22, .15, .025), (0, .33, .147), c, .012, (17, 0, 0)), bloque("lija", (.2, .55, .006), (0, 0, .14), a, .002)]
        for y in (-.21, .21): cu.append(tubo("eje", (-.1, y, .055), (.1, y, .055), .022, me, 8)); cu.append(bloque("truck", (.06, .06, .06), (0, y, .085), me, .012))
        for y, n in ((-.21, "del"), (.21, "tras")):
            for s, q in ((1, "izq"), (-1, "der")): R(f"rueda_{n}_{q}", s * .095, y, .042, .05)
        pt = dict(pie_izq=(0, -.2, .14), pie_der=(0, .2, .14), pie_empuje=(-.24, 0, 0), camara=(0, .1, 1.5))
    if t == "patinete":
        cu += [bloque("tabla", (.17, .52, .035), (0, .06, .1), c, .015), bloque("lija", (.14, .42, .006), (0, .08, .12), a, .002), bloque("cuello", (.06, .16, .05), (0, -.24, .13), me, .018, (-28, 0, 0)), bloque("guardabarros", (.07, .16, .02), (0, .34, .19), d, .008, (-14, 0, 0))]
        giro = (0, -.33, .1); dr += [tubo("barra", (0, -.33, .1), (0, -.27, .92), .038, me), tubo("manillar", (-.23, -.27, .92), (.23, -.27, .92), .03, me)] + [tubo("puno", (s * .15, -.27, .92), (s * .25, -.27, .92), .042, g) for s in (1, -1)] + [tubo("horquilla", (0, -.33, .14), (0, -.345, .09), .06, me, 8)]
        R("rueda_del", 0, -.35, .075, .035); R("rueda_tras", 0, .36, .075, .035)
        pt = dict(mano_izq=(.2, -.27, .92), mano_der=(-.2, -.27, .92), pie_izq=(0, -.08, .12), pie_der=(0, .17, .12), pie_empuje=(-.2, .05, 0), camara=(0, .1, 1.6))
    if t == "bici":
        r = .3; ped = (0, .06, .3)
        for a1, b1, w in (((0, -.36, .68), (0, .06, .32), .05), ((0, -.35, .74), (0, .16, .7), .042), ((0, .06, .3), (0, .2, .76), .042)): cu.append(tubo("cuadro", a1, b1, w, c))
        for s in (1, -1): cu += [tubo("vaina", (s * .05, .06, .3), (s * .05, .5, r), .026, c, 8), tubo("tirante", (s * .05, .5, r), (s * .02, .17, .68), .022, c, 8)]
        cu.append(bloque("sillin", (.17, .27, .07), (0, .23, .8), a, .032, (0, 0, 0), 3))
        giro = (0, -.36, .74); dr += [tubo("direccion", (0, -.35, .92), (0, -.39, .62), .045, c), tubo("manillar", (-.27, -.31, .97), (.27, -.31, .97), .028, me), tubo("potencia", (0, -.35, .92), (0, -.31, .97), .035, me)] + [tubo("puno", (s * .19, -.31, .97), (s * .29, -.31, .97), .042, g) for s in (1, -1)] + [tubo("horquilla", (s * .045, -.39, .63), (s * .045, -.5, r), .026, c, 8) for s in (1, -1)]
        for n, y in (("rueda_del", -.5), ("rueda_tras", .5)):
            aro = anillo(n, (0, y, r), r * 2, .05, g); rad = [tubo("radio", (0, 0, 0), (0, math.sin(i * math.tau / 8) * r * .9, math.cos(i * math.tau / 8) * r * .9), .009, me, 5) for i in range(8)] + [tubo("buje", (-.045, 0, 0), (.045, 0, 0), .05, me)]
            for x in rad: x.location = (0, y, r)
            rs.append((unir([aro] + rad, n), y < 0))
        bi = [anillo("plato", (.045, ped[1], ped[2]), .17, .02, me, 16, 5)]
        for s in (1, -1): bi += [tubo("biela", (s * .07, ped[1], ped[2]), (s * .085, ped[1], ped[2] - s * .15), .024, me, 8), bloque("pedal", (.1, .08, .022), (s * .14, ped[1], ped[2] - s * .15), g, .008)]
        b = eje(unir(bi, "pedales"), ped); colgar(b, raiz)
        punto("pie_izq", (.14, ped[1], ped[2] - .135), b); punto("pie_der", (-.14, ped[1], ped[2] + .165), b)
        pt = dict(asiento=(0, .22, .85), mano_izq=(.24, -.31, .97), mano_der=(-.24, -.31, .97), camara=(0, .1, 1.7))
    if t == "moto":
        r = .32
        cu += [bloque("motor", (.26, .42, .3), (0, .02, .38), me, .06), bloque("deposito", (.3, .42, .24), (0, -.14, .72), c, .1), bloque("asiento", (.27, .6, .12), (0, .34, .74), a, .05), bloque("cola", (.22, .28, .12), (0, .62, .8), c, .05, (12, 0, 0)), bloque("basculante", (.2, .5, .08), (0, .42, .36), me, .03), bloque("luz_tras", (.14, .04, .05), (0, .765, .83), M["cuerpo"], .015), tubo("escape", (-.17, .05, .3), (-.17, .68, .4), .08, me), bloque("bajo", (.2, .5, .12), (0, 0, .25), c, .04)] + [tubo("estribo", (s * .1, .12, .3), (s * .25, .12, .3), .035, g, 8) for s in (1, -1)]
        giro = (0, -.42, .72); dr += [tubo("horquilla", (s * .09, -.4, .84), (s * .09, -.62, r), .05, me) for s in (1, -1)] + [bloque("cupula", (.3, .16, .3), (0, -.5, .86), c, .07, (-18, 0, 0)), bola("faro", (.17, .08, .17), (0, -.58, .84), l), tubo("manillar", (-.33, -.32, 1), (.33, -.32, 1), .034, me)] + [tubo("puno", (s * .22, -.32, 1), (s * .35, -.32, 1), .048, g) for s in (1, -1)] + [bloque("guardabarros", (.15, .36, .035), (0, -.62, .67), c, .015)]
        R("rueda_del", 0, -.62, r, .13); R("rueda_tras", 0, .62, r, .17)
        pt = dict(asiento=(0, .22, .81), mano_izq=(.29, -.32, 1), mano_der=(-.29, -.32, 1), pie_izq=(.2, .12, .32), pie_der=(-.2, .12, .32), asiento_2=(0, .5, .82), camara=(0, .1, 1.8), estela=(-.17, .75, .42))
    if t == "quad":
        r = .28
        cu += [bloque("chasis", (.46, 1.05, .2), (0, 0, .4), me, .06), bloque("morro", (.5, .42, .24), (0, -.42, .62), c, .1), bloque("asiento", (.34, .66, .14), (0, .2, .72), a, .06), bloque("parrilla", (.62, .36, .04), (0, .58, .74), g, .015), bloque("defensa", (.5, .06, .1), (0, -.76, .42), g, .03)] + [bloque("aleta", (.3, .56, .06), (s * .4, y, .64), c, .028, (0, s * 10, 0)) for s in (1, -1) for y in (-.46, .5)] + [bola("faro", (.12, .06, .1), (s * .15, -.625, .64), l) for s in (1, -1)] + [bloque("estribera", (.2, .42, .035), (s * .34, .02, .34), g, .015) for s in (1, -1)] + [tubo("eje", (-.42, y, r), (.42, y, r), .06, me) for y in (-.5, .5)]
        giro = (0, -.3, .75); dr += [tubo("columna", (0, -.3, .7), (0, -.2, .98), .05, me), tubo("manillar", (-.33, -.18, 1), (.33, -.18, 1), .034, me)] + [tubo("puno", (s * .22, -.18, 1), (s * .35, -.18, 1), .048, g) for s in (1, -1)]
        for n, y in (("del", -.5), ("tras", .5)):
            for s, q in ((1, "izq"), (-1, "der")): R(f"rueda_{n}_{q}", s * .43, y, r, .22)
        pt = dict(asiento=(0, .2, .8), mano_izq=(.29, -.18, 1), mano_der=(-.29, -.18, 1), pie_izq=(.34, 0, .36), pie_der=(-.34, 0, .36), asiento_2=(0, .45, .81), camara=(0, .1, 1.9), estela=(0, .8, .3))
    cuerpo = unir(cu, "cuerpo"); colgar(cuerpo, raiz); man = None
    if dr: man = eje(unir(dr, "manillar"), giro); colgar(man, raiz)
    for o, del_ in rs: colgar(o, man if del_ and man and t not in ("quad",) else raiz)
    for n, p in pt.items(): punto(n, p, man if man and n.startswith("mano") else raiz)
    e = f.get("escala", 1.0); raiz.scale = (e, e, e)
    raiz["manejo"] = json.dumps({**MANEJO[t], **f.get("manejo", {}), "tipo": t})
    return raiz

if __name__ == "__main__":
    a = argumentos()
    if len(a) < 2: sys.exit(__doc__)
    f = json.load(open(a[0], encoding="utf8")); hacer(f); n = triangulos(); s = os.path.abspath(a[1]); exportar(f"{s}/{f['nombre']}.glb"); bpy.ops.wm.save_as_mainfile(filepath=f"{s}/{f['nombre']}.blend")
    if "--sin-fotos" not in a:
        fs = []
        for k, g in (("frente", 25), ("lado", 90), ("detras", 215)): r = math.radians(g); fs.append(f"{s}/fotos/{k}.png"); foto(fs[-1], (0, 0, .42), (math.sin(r) * 2.9, -math.cos(r) * 2.9, 1.15), tam=(480, 400))
        hoja(fs, f"{s}/hoja.png", 3)
    print(json.dumps({"nombre": f["nombre"], "triangulos": n}))
