"""Hace un objeto de casa que funciona: con partes que se mueven y puntos donde van las manos.
Uso: blender -b -P objeto.py -- ficha.json carpeta [--sin-fotos]     tipos: lavadora tendedero cocina cesto fregona"""
import json, math, os, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from casa import *
COLORES = {"cuerpo": "#F4F1EA", "detalle": "#E4572E", "metal": "#9AA5B1", "oscuro": "#2F3440", "cristal": "#8EC9DE", "tela": "#3E7CB1", "tela2": "#F2C14E"}
TIPOS = ["lavadora", "tendedero", "cocina", "cesto", "fregona"]

def hacer(f):
    limpiar(); t = f["tipo"]
    if t not in TIPOS: sys.exit(f"tipo «{t}» no existe. Hay: {', '.join(TIPOS)}")
    M = {n: material(n, c, .3 if n in ("metal", "cristal") else .7, .5 if n == "metal" else 0) for n, c in {**COLORES, **f.get("colores", {})}.items()}
    c, d, m, o, v, t1, t2 = (M[x] for x in COLORES)
    raiz = bpy.data.objects.new(f["nombre"], None); bpy.context.scene.collection.objects.link(raiz)
    fijo, movil, pt, pasos = [], [], {}, []
    if t == "lavadora":
        fijo = [bloque("caja", (.62, .6, .86), (0, 0, .45), c, .05), bloque("panel", (.56, .02, .11), (0, -.3, .8), o, .008), bola("mando", (.075, .04, .075), (.18, -.315, .8), d), bloque("jabon", (.17, .015, .07), (-.16, -.312, .8), c, .006), bola("hueco", (.4, .08, .4), (0, -.27, .42), o, lados=20)] + [bloque("pata", (.06, .06, .04), (x, y, .02), o, .01) for x in (-.24, .24) for y in (-.22, .22)]
        p = anillo("aro", (0, 0, 0), .46, .055, m); p.data.transform(Matrix.Rotation(math.pi / 2, 4, "Z")); p.location = (0, -.31, .42)
        movil = [("puerta", unir([p, bola("ojo_buey", (.36, .07, .36), (0, -.31, .42), v, lados=20), bloque("tirador", (.03, .03, .1), (-.215, -.34, .42), d, .01)], "puerta"), (.23, -.31, .42), "z", 115)]
        tam = anillo("tambor", (0, 0, 0), .33, .03, m, 20, 6); tam.data.transform(Matrix.Rotation(math.pi / 2, 4, "Z")); tam.location = (0, -.3, .42); movil.append(("tambor", tam, (0, -.3, .42), "y", 360))
        pt = dict(mano_der=(-.215, -.37, .42), dejar=(0, -.24, .42), boton=(.18, -.34, .8), de_pie=(0, -.85, 0)); pasos = ["abrir puerta", "meter ropa", "cerrar puerta", "echar jabón", "girar mando", "tambor gira", "abrir puerta", "sacar ropa"]
    if t == "tendedero":
        fijo = [tubo("pata", (x, s * .32, 0), (x, -s * .12, 1.0), .028, m, 8) for x in (-.62, .62) for s in (1, -1)] + [tubo("larguero", (-.64, y, .98), (.64, y, .98), .024, m, 8) for y in (-.36, .36)] + [tubo("lateral", (x, -.36, .98), (x, .36, .98), .024, m, 8) for x in (-.62, .62)] + [tubo("cuerda", (-.62, y, .985), (.62, y, .985), .009, c, 5) for y in (-.24, -.12, 0, .12, .24)]
        pr = [("camiseta", -.32, -.24, .34, .36, t1), ("toalla", .22, -.24, .5, .48, t2), ("pantalon", -.1, 0, .3, .52, o), ("calcetin", .42, 0, .1, .2, d), ("sabana", .0, .24, 1.0, .56, c)]
        for n, x, y, w, h, mt in pr:
            pz = [bloque(n, (w, .03, h), (x, y, .985 - h / 2), mt, .012)] + [bloque("pinza", (.02, .045, .06), (x + s * w * .36, y, .99), d, .006) for s in (1, -1)]
            if n == "camiseta": pz += [bloque("manga", (.13, .03, .16), (x + s * .21, y, .9), mt, .012, (0, s * -35, 0)) for s in (1, -1)]
            movil.append(("ropa_" + n, unir(pz, "ropa_" + n), (x, y, .985), "x", 12))
        pt = dict(mano_izq=(.15, -.36, 1), mano_der=(-.15, -.36, 1), dejar=(0, -.24, .98), cesto=(.75, -.5, 0), de_pie=(0, -.8, 0)); pasos = ["coger prenda", "sacudir", "colgar", "poner pinza", "siguiente"]
    if t == "cocina":
        fijo = [bloque("mueble", (.62, .58, .84), (0, 0, .43), c, .03), bloque("encimera", (.66, .62, .05), (0, 0, .875), o, .015), bloque("ventana", (.4, .015, .26), (0, -.297, .4), o, .01), bloque("frontal", (.6, .02, .1), (0, -.3, .76), m, .008)] + [bola("mando", (.05, .05, .05), (x, -.32, .76), d, lados=8) for x in (-.2, -.07, .07, .2)]
        for x, y in ((-.16, -.14), (.16, -.14), (-.16, .14), (.16, .14)): q = anillo("fuego", (0, 0, 0), .19, .022, m, 16, 5); q.data.transform(Matrix.Rotation(math.pi / 2, 4, "Y")); q.location = (x, y, .905); fijo.append(q)
        ho = unir([bloque("horno", (.54, .03, .46), (0, -.3, .4), c, .012), bloque("cristal", (.38, .012, .22), (0, -.318, .4), v, .006), tubo("asa", (-.2, -.345, .59), (.2, -.345, .59), .025, m, 8)], "puerta_horno")
        ol = unir([tubo("olla", (.16, -.14, .915), (.16, -.14, 1.04), .22, d, 20), tubo("asa_olla", (.02, -.14, 1.01), (.3, -.14, 1.01), .03, o, 8), tubo("caldo", (.16, -.14, 1.035), (.16, -.14, 1.043), .19, t2, 20)], "olla")
        cu = unir([tubo("mango", (.16, -.18, 1.0), (.2, -.3, 1.22), .022, t2, 6), bola("pala", (.05, .03, .07), (.16, -.17, .99), t2, lados=8)], "cuchara")
        movil = [("puerta_horno", ho, (0, -.3, .17), "x", 80), ("olla", ol, (.16, -.14, .915), "", 0), ("cuchara", cu, (.16, -.17, .99), "z", 360)]
        pt = dict(mano_der=(.2, -.3, 1.2), mano_izq=(.31, -.14, 1.01), boton=(.2, -.34, .76), de_pie=(.1, -.8, 0)); pasos = ["encender fuego", "poner olla", "echar comida", "remover", "probar", "apagar", "servir"]
    if t == "cesto":
        fijo = [bloque("cesto", (.52, .36, .3), (0, 0, .16), d, .05, afilar=.85), bloque("borde", (.56, .4, .035), (0, 0, .31), c, .015)] + [bola("ropa", (.24, .2, .14), (x, y, .33), k, (i * 30, 0, 0)) for i, (x, y, k) in enumerate(((-.12, .03, t1), (.1, -.03, t2), (.02, .06, c)))]
        pt = dict(mano_izq=(.28, 0, .3), mano_der=(-.28, 0, .3), de_pie=(0, -.5, 0)); pasos = ["agacharse", "coger", "llevar", "dejar"]
    if t == "fregona":
        fijo = [tubo("palo", (0, 0, .12), (0, 0, 1.3), .028, d, 10), tubo("cabezal", (0, 0, .1), (0, 0, .17), .1, o, 12, .05)] + [tubo("tira", (math.cos(i * .785) * .03, math.sin(i * .785) * .03, .12), (math.cos(i * .785) * .13, math.sin(i * .785) * .13, .015), .035, c, 6) for i in range(8)]
        pt = dict(mano_der=(0, 0, 1.2), mano_izq=(0, 0, .85)); pasos = ["mojar", "escurrir", "fregar", "volver a mojar"]
    colgar(unir(fijo, "fijo"), raiz)
    for n, q, e, _, _ in movil: colgar(eje(q, e), raiz)
    for n, p in pt.items(): punto(n, p, raiz)
    raiz["uso"] = json.dumps({"tipo": t, "pasos": pasos, "mueve": {n: {"eje": x, "grados": g} for n, _, _, x, g in movil if x}}, ensure_ascii=False)
    return raiz

if __name__ == "__main__":
    a = argumentos()
    if len(a) < 2: sys.exit(__doc__)
    f = json.load(open(a[0], encoding="utf8")); hacer(f); n = triangulos(); s = os.path.abspath(a[1]); exportar(f"{s}/{f['nombre']}.glb"); bpy.ops.wm.save_as_mainfile(filepath=f"{s}/{f['nombre']}.blend")
    if "--sin-fotos" not in a:
        fs = []
        for k, g in (("frente", 25), ("lado", 80), ("detras", 215)): r = math.radians(g); fs.append(f"{s}/fotos/{k}.png"); foto(fs[-1], (0, 0, .55), (math.sin(r) * 3.1, -math.cos(r) * 3.1, 1.5), tam=(480, 400))
        hoja(fs, f"{s}/hoja.png", 3)
    print(json.dumps({"nombre": f["nombre"], "triangulos": n}))
