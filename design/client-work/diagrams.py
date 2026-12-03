"""Drawings of the client write-ups (under NDA: no client or product
names). Writes, in the palette of the Bidali diagram,
`public/work/<slug>/architecture-<layout>-<lang>.svg` and
`public/work/<slug>/wireframe-<layout>-<lang>.svg`. They are drawn in the
site's own look (ink, ice, cobalt, one red mark, Geist Mono labels): the
layout code below uses working colours and `save()` maps them. A wireframe is a
schematic of the interface (regions and controls, generic labels), not a
copy of the product's screens; its tall file is the same drawing. Run from the repo root:

    python3 design/client-work/diagrams.py
"""
import base64, pathlib, random

HERE = pathlib.Path(__file__).parent
ROOT = HERE.parent.parent
FONT = base64.b64encode((HERE / "geist-mono-500-latin.woff2").read_bytes()).decode()
INK, GREY = "#1e1e1e", "#868e96"
BLUE, GREEN, PURPLE, YELLOW = "#a5d8ff", "#b2f2bb", "#d0bfff", "#ffec99"


class Svg:
    def __init__(self, w, h, lang, seed):
        self.w, self.h, self.lang, self.out = w, h, lang, []
        self.rnd = random.Random(seed)

    def t(self, s):
        return s[self.lang] if isinstance(s, dict) else s

    def j(self, n=1.2):
        return 0  # ruled lines, like the site: no hand wobble

    def group(self, x, y, w, h, label):
        self.out.append(
            f'<rect x="{x}" y="{y}" width="{w}" height="{h}" rx="14" fill="none" '
            f'stroke="{GREY}" stroke-width="1.5" stroke-dasharray="7 6"/>'
            f'<text x="{x + 12}" y="{y - 8}" font-size="15" fill="{GREY}">{self.t(label)}</text>'
        )

    def box(self, x, y, w, h, label, fill, sub=None):
        r = 2
        j = self.j
        d = (
            f"M{x + r + j()} {y + j()} L{x + w - r + j()} {y + j()} Q{x + w + j()} {y + j()} {x + w + j()} {y + r + j()} "
            f"L{x + w + j()} {y + h - r + j()} Q{x + w + j()} {y + h + j()} {x + w - r + j()} {y + h + j()} "
            f"L{x + r + j()} {y + h + j()} Q{x + j()} {y + h + j()} {x + j()} {y + h - r + j()} "
            f"L{x + j()} {y + r + j()} Q{x + j()} {y + j()} {x + r + j()} {y + j()} Z"
        )
        self.out.append(f'<path d="{d}" fill="{fill}" stroke="{INK}" stroke-width="1.6" stroke-linejoin="round"/>')
        cx = x + w / 2
        if sub:
            self.out.append(
                f'<text x="{cx}" y="{y + h / 2 - 3}" font-size="17" fill="{INK}" text-anchor="middle">{self.t(label)}</text>'
                f'<text x="{cx}" y="{y + h / 2 + 16}" font-size="13" fill="#495057" text-anchor="middle">{self.t(sub)}</text>'
            )
        else:
            self.out.append(
                f'<text x="{cx}" y="{y + h / 2 + 6}" font-size="17" fill="{INK}" text-anchor="middle">{self.t(label)}</text>'
            )

    def arrow(self, x1, y1, x2, y2, label=None, dx=0, dy=0):
        mx, my = (x1 + x2) / 2 + self.j(3), (y1 + y2) / 2 + self.j(3)
        self.out.append(
            f'<path d="M{x1} {y1} Q{mx} {my} {x2} {y2}" fill="none" stroke="{INK}" '
            f'stroke-width="1.5" stroke-linecap="round" marker-end="url(#a)"/>'
        )
        if label:
            self.out.append(
                f'<text x="{(x1 + x2) / 2 + dx}" y="{(y1 + y2) / 2 + dy}" font-size="13" fill="{GREY}" '
                f'text-anchor="middle">{self.t(label)}</text>'
            )

    # Wireframe primitives: plain strokes, grey bars for text.
    def rect(self, x, y, w, h, fill="none", stroke=INK, rx=6, sw=1.4, dash=None):
        d = f' stroke-dasharray="{dash}"' if dash else ""
        self.out.append(
            f'<rect x="{x}" y="{y}" width="{w}" height="{h}" rx="{rx}" fill="{fill}" '
            f'stroke="{stroke}" stroke-width="{sw}"{d}/>'
        )

    def bar(self, x, y, w, h=7, fill="#ced4da"):
        self.out.append(f'<rect x="{x}" y="{y}" width="{w}" height="{h}" rx="{h / 2}" fill="{fill}"/>')

    def line(self, x1, y1, x2, y2, stroke=INK, sw=1.4, arrow=False):
        m = ' marker-end="url(#a)"' if arrow else ""
        self.out.append(
            f'<path d="M{x1} {y1} L{x2} {y2}" fill="none" stroke="{stroke}" stroke-width="{sw}" stroke-linecap="round"{m}/>'
        )

    def dot(self, x, y, r=5, fill=INK, stroke="none"):
        self.out.append(f'<circle cx="{x}" cy="{y}" r="{r}" fill="{fill}" stroke="{stroke}" stroke-width="1.4"/>')

    def text(self, x, y, s, size=14, fill=INK, anchor="start"):
        self.out.append(f'<text x="{x}" y="{y}" font-size="{size}" fill="{fill}" text-anchor="{anchor}">{self.t(s)}</text>')

    def button(self, x, y, w, label, fill="#fff", h=26):
        self.rect(x, y, w, h, fill=fill, rx=6)
        self.text(x + w / 2, y + h / 2 + 5, label, 13, anchor="middle")

    def window(self, title=None):
        # No frame of its own: the page's plate is the window's edge.
        self.line(0, 36, self.w, 36)
        for i, c in enumerate(("#ffa8a8", "#ffec99", "#b2f2bb")):
            self.dot(24 + i * 18, 20, 5, c, INK)
        if title:
            self.text(self.w / 2, 25, title, 13, GREY, "middle")

    def sidebar(self, items, active, w=150):
        self.line(w, 36, w, self.h)
        self.bar(20, 56, 70, 10, "#adb5bd")
        for i, item in enumerate(items):
            y = 86 + i * 34
            if i == active:
                self.rect(12, y - 6, w - 24, 28, fill="#e7f5ff", rx=6, sw=1.2)
            self.dot(26, y + 8, 4, GREY)
            self.text(40, y + 13, item, 13)

    def save(self, slug, layout, name="architecture"):
        body = "".join(self.out)
        svg = (
            f'<svg version="1.1" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {self.w} {self.h}" '
            f'width="{self.w * 2}" height="{self.h * 2}"><defs><style>@font-face{{font-family:Mono;'
            f'src:url(data:font/woff2;base64,{FONT})}}text{{font-family:Mono,ui-monospace,monospace;'
            f'font-weight:500;text-transform:uppercase;letter-spacing:.06em}}</style>'
            f'<marker id="a" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto">'
            f'<path d="M1 1 L9 5 L1 9" fill="none" stroke="{INK}" stroke-width="1.5" stroke-linecap="square"/></marker>'
            f'<pattern id="d" width="24" height="24" patternUnits="userSpaceOnUse">'
            f'<circle cx="12" cy="12" r="0.8" fill="#16203d"/></pattern></defs>'
            f"{BACKDROP if name == 'wireframe' else ''}{body}</svg>\n"
        )
        # A wireframe is a plate on ink; an architecture diagram sits on the paper.
        tone = INK_TONE if name == "wireframe" else PAPER_TONE
        (ROOT / "public/work" / slug / f"{name}-{layout}-{self.lang}.svg").write_text(restyle(svg, tone))


BACKDROP = '<rect width="100%" height="100%" fill="#04060f"/><rect width="100%" height="100%" fill="url(#d)"/>'

# Working colour -> the site's palette, (strokes, fills) per tone. Strokes
# take a quieter tone than text.
INK_TONE = (
    {"#1e1e1e": "#6f87b3", "#868e96": "#3a4a70", "#dee2e6": "#16203d"},
    {
        "#1e1e1e": "#d8eaff",  # ice: text and solid marks
        "#868e96": "#8fa6cc",  # muted labels
        "#495057": "#8fa6cc",
        "#a5d8ff": "#0543a4",  # cobalt: the piece the page is about
        "#b2f2bb": "#061a5c",  # navy
        "#d0bfff": "#0a1024",  # lifted ink
        "#ffec99": "#0a1024",
        "#ffa8a8": "#e8261c",  # the one red
        "#fff": "#0a1024",
        "#fbfaf7": "#04060f",
        "#e7f5ff": "#061a5c",
        "#f1f3f5": "#04060f",
        "#ced4da": "#243152",  # text bars
        "#adb5bd": "#3a4a70",
    },
)
PAPER_TONE = (
    {"#1e1e1e": "#262626", "#868e96": "#a39f96"},
    {
        "#1e1e1e": "#262626",  # paper ink
        "#868e96": "#66645f",  # paper ink, muted
        "#495057": "#66645f",
        "#a5d8ff": "#cfdcf2",  # a cobalt wash: the piece the page is about
        "#b2f2bb": "#e4e0d7",  # paper, a step darker
        "#d0bfff": "#faf8f4",  # paper, a step lighter
        "#ffec99": "#faf8f4",
    },
)


def restyle(svg, tone):
    import re

    svg = re.sub(r'stroke="(#[0-9a-f]+)"', lambda m: f'stroke="{tone[0].get(m[1], m[1])}"', svg)
    svg = re.sub(r'fill="(#[0-9a-f]+)"', lambda m: f'fill="{tone[1].get(m[1], m[1])}"', svg)
    svg = re.sub(r'rx="(6|8|12|14)"', 'rx="2"', svg)
    svg = re.sub(r'stroke-width="(1\.[2-6]|2\.2)"', 'stroke-width="1"', svg)
    svg = svg.replace('stroke-dasharray="7 6"', 'stroke-dasharray="2 4"')
    size = lambda n: 12 if n >= 16 else 10 if n >= 13 else 9
    svg = re.sub(r'font-size="(\d+)"', lambda m: f'font-size="{size(int(m[1]))}"', svg)
    return svg


L = lambda en, es: {"en": en, "es": es}


def task_platform(lang):
    team, aws, ext = L("Team", "Equipo"), "AWS · Terraform", L("Outside", "Fuera")
    app = (L("Web app", "App web"), "React")
    api = ("API", "FastAPI")
    db = (L("Database", "Base de datos"), "SQLite")
    val = (L("Task validation", "Validación de tareas"), L("isolated container", "contenedor aislado"))
    run = (L("Benchmark run", "Corrida del benchmark"), L("EC2 desktop", "escritorio en EC2"))
    brk = (L("Cost broker", "Broker de costo"), L("caps each model call", "limita cada llamada"))
    mod = (L("Model API", "API del modelo"), None)

    s = Svg(940, 480, lang, 1)
    s.group(10, 40, 190, 420, team)
    s.group(240, 40, 460, 420, aws)
    s.group(740, 40, 190, 420, ext)
    s.box(20, 198, 170, 64, app[0], BLUE, app[1])
    s.box(260, 198, 170, 64, api[0], GREEN, api[1])
    s.box(260, 350, 170, 64, db[0], YELLOW, db[1])
    s.box(500, 70, 180, 64, val[0], PURPLE, val[1])
    s.box(500, 198, 180, 64, brk[0], GREEN, brk[1])
    s.box(500, 350, 180, 64, run[0], PURPLE, run[1])
    s.box(750, 198, 170, 64, mod[0], BLUE)
    s.arrow(190, 230, 258, 230, "HTTPS", dy=-8)
    s.arrow(345, 262, 345, 348)
    s.arrow(430, 215, 498, 110)
    s.arrow(430, 245, 498, 375)
    s.arrow(590, 134, 590, 196)
    s.arrow(590, 350, 590, 264)
    s.arrow(680, 230, 748, 230)
    s.save("benchmark-studio", "wide")

    s = Svg(468, 720, lang, 2)
    s.group(10, 30, 448, 100, team)
    s.group(10, 170, 448, 380, aws)
    s.group(10, 590, 448, 110, ext)
    s.box(24, 48, 195, 64, app[0], BLUE, app[1])
    s.box(24, 195, 195, 64, api[0], GREEN, api[1])
    s.box(249, 195, 195, 64, db[0], YELLOW, db[1])
    s.box(24, 320, 195, 64, val[0], PURPLE, val[1])
    s.box(249, 320, 195, 64, run[0], PURPLE, run[1])
    s.box(136, 455, 195, 64, brk[0], GREEN, brk[1])
    s.box(136, 613, 195, 64, mod[0], BLUE)
    s.arrow(121, 112, 121, 193, "HTTPS", dx=30)
    s.arrow(219, 227, 247, 227)
    s.arrow(121, 259, 121, 318)
    s.arrow(200, 259, 300, 318)
    s.arrow(121, 384, 200, 453)
    s.arrow(346, 384, 270, 453)
    s.arrow(233, 519, 233, 611)
    s.save("benchmark-studio", "tall")


def recorder(lang):
    pc, aws, svc = L("Player's computer", "Computadora del jugador"), "AWS", L("Services", "Servicios")
    app = (L("Desktop app", "App de escritorio"), "Electron · React")
    que = (L("Upload queue", "Cola de subida"), L("retries, keeps order", "reintenta, en orden"))
    acc = (L("Sign-in and updates", "Acceso y actualizaciones"), L("Clerk · update server", "Clerk · servidor propio"))
    s3 = (L("Recordings", "Grabaciones"), "S3")
    api = ("API", "FastAPI · PostgreSQL")
    sqs = (L("Analysis jobs", "Trabajos de análisis"), "SQS")
    wrk = (L("Analysis worker", "Worker de análisis"), L("video · behaviour", "video · comportamiento"))

    s = Svg(940, 480, lang, 3)
    s.group(10, 40, 250, 270, pc)
    s.group(10, 350, 250, 110, svc)
    s.group(330, 40, 600, 270, aws)
    s.box(35, 70, 200, 64, que[0], YELLOW, que[1])
    s.box(35, 215, 200, 64, app[0], BLUE, app[1])
    s.box(35, 373, 200, 64, acc[0], PURPLE, acc[1])
    s.box(360, 70, 200, 64, s3[0], GREEN, s3[1])
    s.box(360, 215, 200, 64, api[0], GREEN, api[1])
    s.box(700, 70, 200, 64, wrk[0], PURPLE, wrk[1])
    s.box(700, 215, 200, 64, sqs[0], YELLOW, sqs[1])
    s.arrow(135, 215, 135, 136)
    s.arrow(135, 279, 135, 371)
    s.arrow(235, 102, 358, 102)
    s.arrow(235, 247, 358, 247, "HTTPS", dy=-8)
    s.arrow(560, 247, 698, 247)
    s.arrow(800, 215, 800, 136)
    s.arrow(700, 102, 562, 102, L("reads the video", "lee el video"), dy=-8)
    s.save("vidlog", "wide")

    s = Svg(468, 640, lang, 4)
    s.group(10, 30, 448, 100, svc)
    s.group(10, 180, 448, 100, pc)
    s.group(10, 330, 448, 290, aws)
    s.box(24, 48, 200, 64, acc[0], PURPLE, acc[1])
    s.box(24, 198, 200, 64, app[0], BLUE, app[1])
    s.box(244, 198, 200, 64, que[0], YELLOW, que[1])
    s.box(24, 365, 200, 64, api[0], GREEN, api[1])
    s.box(244, 365, 200, 64, s3[0], GREEN, s3[1])
    s.box(24, 525, 200, 64, sqs[0], YELLOW, sqs[1])
    s.box(244, 525, 200, 64, wrk[0], PURPLE, wrk[1])
    s.arrow(124, 198, 124, 114)
    s.arrow(224, 230, 242, 230)
    s.arrow(124, 262, 124, 363, "HTTPS", dx=30)
    s.arrow(344, 262, 344, 363)
    s.arrow(124, 429, 124, 523)
    s.arrow(224, 557, 242, 557)
    s.arrow(344, 525, 344, 431, L("reads the video", "lee el video"), dx=-52)
    s.save("vidlog", "tall")


def flowchart(lang):
    aut, vtp, tg = (
        L("Authoring", "Creación"),
        L("Virtual training platform · Django", "Plataforma de entrenamiento virtual · Django"),
        "Telegram",
    )
    ed = (L("Flowchart builder", "Constructor de diagramas"), "React · React Flow")
    gen = (L("Generation API", "API de generación"), "FastAPI")
    oai = ("OpenAI", L("structured outputs", "salidas estructuradas"))
    fc = (L("Flowchart", "Diagrama"), L("JSON · acyclic graph", "JSON · grafo acíclico"))
    tut = (L("AI tutor", "Tutor de IA"), L("guides and grades", "guía y califica"))
    les = (L("Lessons", "Lecciones"), L("the builder, embedded", "el constructor, integrado"))
    bot = (L("Study bots", "Bots de estudio"), "FastAPI")

    s = Svg(940, 480, lang, 5)
    s.group(10, 40, 250, 420, aut)
    s.group(600, 40, 330, 270, vtp)
    s.group(600, 350, 330, 110, tg)
    s.box(30, 70, 210, 64, oai[0], PURPLE, oai[1])
    s.box(30, 215, 210, 64, gen[0], GREEN, gen[1])
    s.box(30, 373, 210, 64, ed[0], BLUE, ed[1])
    s.box(330, 215, 200, 64, fc[0], YELLOW, fc[1])
    s.box(665, 70, 200, 64, les[0], BLUE, les[1])
    s.box(665, 215, 200, 64, tut[0], GREEN, tut[1])
    s.box(665, 373, 200, 64, bot[0], PURPLE, bot[1])
    s.arrow(135, 373, 135, 281)
    s.arrow(135, 215, 135, 136)
    s.arrow(240, 395, 345, 281)
    s.arrow(530, 232, 663, 110)
    s.arrow(530, 247, 663, 247)
    s.arrow(530, 262, 663, 395)
    s.save("lesson-graph", "wide")

    s = Svg(468, 560, lang, 6)
    s.group(10, 30, 448, 220, aut)
    s.group(234, 295, 224, 100, tg)
    s.group(10, 440, 448, 100, vtp)
    s.box(24, 48, 200, 64, ed[0], BLUE, ed[1])
    s.box(244, 48, 200, 64, gen[0], GREEN, gen[1])
    s.box(244, 168, 200, 64, oai[0], PURPLE, oai[1])
    s.box(24, 313, 195, 64, fc[0], YELLOW, fc[1])
    s.box(249, 313, 195, 64, bot[0], PURPLE, bot[1])
    s.box(24, 458, 200, 64, les[0], BLUE, les[1])
    s.box(244, 458, 200, 64, tut[0], GREEN, tut[1])
    s.arrow(224, 80, 242, 80)
    s.arrow(344, 112, 344, 166)
    s.arrow(124, 112, 124, 311)
    s.arrow(219, 345, 247, 345)
    s.arrow(124, 377, 124, 456)
    s.arrow(190, 377, 300, 456)
    s.save("lesson-graph", "tall")


def save_wire(s, slug):
    s.save(slug, "wide", "wireframe")
    s.save(slug, "tall", "wireframe")


def wire_task_platform(lang):
    s = Svg(940, 560, lang, 11)
    s.window()
    s.sidebar([L("Runs", "Corridas"), L("Tasks", "Tareas"), L("Task creator", "Crear tareas"), L("New run", "Nueva corrida")], 2)
    # header
    s.text(170, 64, L("New task · draft", "Tarea nueva · borrador"), 16)
    s.text(790, 62, L("Budget", "Presupuesto"), 12, GREY, "end")
    s.rect(798, 53, 120, 10, fill="#fff", rx=5, sw=1.2)
    s.bar(799, 54, 70, 8, GREEN)
    s.line(150, 78, 940, 78, GREY, 1)
    # conversation
    s.text(170, 100, L("Conversation", "Conversación"), 12, GREY)
    s.rect(170, 110, 200, 54, fill="#fff")
    s.bar(182, 124, 170); s.bar(182, 138, 150); s.bar(182, 152, 90)
    s.rect(210, 174, 200, 68, fill="#e7f5ff")
    s.bar(222, 188, 170); s.bar(222, 202, 160); s.bar(222, 216, 170); s.bar(222, 230, 60)
    s.rect(170, 252, 200, 40, fill="#fff")
    s.bar(182, 266, 160); s.bar(182, 280, 110)
    s.text(170, 330, L("Files to send", "Archivos a enviar"), 12, GREY)
    for k in range(3):
        s.rect(170 + k * 82, 340, 74, 26, fill="#fff", dash="4 3")
        s.bar(180 + k * 82, 350, 50)
    s.rect(170, 492, 240, 44, fill="#fff")
    s.text(182, 519, L("Describe the task…", "Describe la tarea…"), 13, GREY)
    s.button(346, 501, 56, L("Send", "Enviar"), BLUE)
    s.line(424, 78, 424, 560, GREY, 1)
    # file tree
    s.text(438, 100, L("Files", "Archivos"), 12, GREY)
    for k, wd in enumerate((70, 56, 78, 62, 50, 72)):
        s.dot(444 + (10 if k in (1, 2, 4) else 0), 122 + k * 22, 3, GREY)
        s.bar(454 + (10 if k in (1, 2, 4) else 0), 119 + k * 22, wd)
    s.line(560, 78, 560, 380, GREY, 1)
    # code
    s.text(570, 100, L("Task code", "Código de la tarea"), 12, GREY)
    s.rect(570, 110, 350, 262, fill="#fff")
    for k, (ind, wd) in enumerate(((0, 150), (16, 210), (16, 120), (32, 240), (32, 180), (16, 90), (0, 0), (0, 170), (16, 230), (32, 140), (32, 200), (16, 110))):
        s.text(580, 133 + k * 20, str(k + 1), 10, GREY)
        if wd:
            s.bar(600 + ind, 126 + k * 20, wd, 7, "#d0bfff" if k in (0, 7) else "#ced4da")
    s.line(424, 380, 940, 380, GREY, 1)
    # checks
    s.text(438, 402, L("Before publishing", "Antes de publicar"), 12, GREY)
    checks = [L("Tests pass", "Pruebas pasan"), L("Grader rejects near misses", "El evaluador rechaza casi aciertos"), L("Agent attempt on a fresh desktop", "Intento de agente en escritorio nuevo")]
    for k, c in enumerate(checks):
        y = 424 + k * 30
        s.dot(448, y, 8, GREEN if k < 2 else YELLOW, INK)
        s.text(464, y + 5, c, 13)
        s.text(760, y + 5, L("passed", "pasó") if k < 2 else L("running…", "corriendo…"), 12, GREY)
    s.button(820, 506, 100, L("Publish", "Publicar"), GREEN, 30)
    save_wire(s, "benchmark-studio")


def wire_recorder(lang):
    s = Svg(940, 560, lang, 12)
    s.window(L("Desktop app", "App de escritorio"))
    s.sidebar([L("Record", "Grabar"), L("Sessions", "Sesiones"), L("Upload queue", "Cola de subida"), L("Account", "Cuenta"), L("Settings", "Ajustes")], 0)
    s.text(170, 64, L("Recording", "Grabando"), 16)
    s.dot(252 if lang == "en" else 250, 59, 6, "#ffa8a8", INK)
    s.text(268, 64, "00:12:48", 14, GREY)
    # preview
    s.rect(170, 82, 500, 282, fill="#fff")
    s.line(170, 82, 670, 364, "#dee2e6", 1)
    s.line(670, 82, 170, 364, "#dee2e6", 1)
    s.text(420, 228, L("Game preview", "Vista previa del juego"), 14, GREY, "middle")
    # controls
    s.button(170, 378, 90, L("Pause", "Pausar"))
    s.button(270, 378, 90, L("Stop", "Detener"), "#ffa8a8")
    s.text(670, 396, L("Game: selected title", "Juego: título elegido"), 12, GREY, "end")
    # inputs
    s.text(170, 432, L("Player inputs, in step with the video", "Entradas del jugador, sincronizadas con el video"), 12, GREY)
    s.rect(170, 442, 500, 94, fill="#fff")
    keys = [("W", 228, 452, True), ("A", 196, 484, False), ("S", 228, 484, False), ("D", 260, 484, True)]
    for k, x, y, on in keys:
        s.rect(x, y, 28, 28, fill=BLUE if on else "#fff", rx=5)
        s.text(x + 14, y + 19, k, 13, anchor="middle")
    s.rect(306, 484, 110, 28, fill="#fff", rx=5)
    s.text(361, 503, L("Space", "Espacio"), 12, GREY, "middle")
    s.rect(446, 452, 44, 68, fill="#fff", rx=20)
    s.line(468, 452, 468, 480)
    s.rect(447, 453, 20, 27, fill=BLUE, stroke="none", rx=10)
    for k in range(5):
        s.bar(510, 458 + k * 14, (130, 100, 140, 90, 120)[k], 6)
    s.line(686, 36, 686, 560, GREY, 1)
    # queue
    s.text(700, 64, L("Upload queue", "Cola de subida"), 14)
    states = [(L("Uploaded", "Subida"), 1.0, GREEN), (L("Uploading 62%", "Subiendo 62%"), 0.62, BLUE), (L("Waiting", "En espera"), 0, None), (L("Retrying", "Reintentando"), 0.2, YELLOW)]
    for k, (lab, pct, col) in enumerate(states):
        y = 82 + k * 78
        s.rect(700, y, 222, 66, fill="#fff")
        s.bar(712, y + 12, 110, 8, "#adb5bd")
        s.text(712, y + 38, lab, 12, GREY)
        s.rect(712, y + 46, 198, 8, fill="#f1f3f5", rx=4, sw=1)
        if pct:
            s.bar(713, y + 47, 196 * pct, 6, col)
    s.text(700, 420, L("Keeps the order and", "Mantiene el orden y"), 12, GREY)
    s.text(700, 438, L("survives closing the app", "sobrevive a cerrar la app"), 12, GREY)
    save_wire(s, "vidlog")


def wire_flowchart(lang):
    s = Svg(940, 560, lang, 13)
    s.window()
    # toolbar
    x = 16
    for lab, wd, col in ((L("+ Node", "+ Nodo"), 70, "#fff"), (L("Generate with AI", "Generar con IA"), 130, PURPLE), (L("Subgraphs", "Subgrafos"), 90, "#fff")):
        s.button(x, 46, wd, lab, col)
        x += wd + 10
    s.rect(x, 46, 150, 26, fill="#fff")
    s.text(x + 10, 64, L("Layout: by column ▾", "Orden: por columna ▾"), 12, GREY)
    x += 160
    s.rect(x, 46, 120, 26, fill="#fff")
    s.text(x + 10, 64, L("Topic: all ▾", "Tema: todos ▾"), 12, GREY)
    s.text(748, 64, L("Read only", "Solo lectura"), 12, GREY, "end")
    s.rect(756, 50, 34, 18, fill="#f1f3f5", rx=9)
    s.dot(766, 59, 6, "#fff", INK)
    s.button(804, 46, 60, L("Import", "Importar"))
    s.button(870, 46, 60, L("Export", "Exportar"))
    s.line(4, 82, 940, 82, GREY, 1)
    # canvas dots
    for gx in range(30, 690, 30):
        for gy in range(104, 550, 30):
            s.dot(gx, gy, 1, "#ced4da")
    # subgraphs
    s.rect(24, 98, 300, 446, stroke=GREY, rx=12, dash="7 6")
    s.text(36, 118, L("Subgraph 1", "Subgrafo 1"), 12, GREY)
    s.rect(350, 98, 320, 446, stroke=GREY, rx=12, dash="7 6")
    s.text(362, 118, L("Subgraph 2", "Subgrafo 2"), 12, GREY)
    nodes = {"a": (104, 134, BLUE), "b": (44, 244, "#fff"), "c": (174, 244, "#fff"), "d": (104, 354, "#fff"), "e": (104, 464, YELLOW),
             "f": (440, 174, YELLOW), "g": (380, 304, "#fff"), "h": (510, 304, GREEN), "i": (440, 434, "#fff")}
    for k, (nx, ny, col) in nodes.items():
        s.rect(nx, ny, 130, 54, fill=col, rx=8, sw=2.2 if k == "f" else 1.4)
        s.bar(nx + 14, ny + 16, 96, 8, "#868e96" if col != "#fff" else "#adb5bd")
        s.bar(nx + 14, ny + 32, 64, 6)
    for a, b in (("a", "b"), ("a", "c"), ("b", "d"), ("c", "d"), ("d", "e"), ("f", "g"), ("f", "h"), ("g", "i"), ("h", "i")):
        ax, ay, _ = nodes[a]; bx, by, _ = nodes[b]
        s.line(ax + 65, ay + 54, bx + 65, by - 2, arrow=True)
    s.line(234, 491, 438, 201, GREY, 1.4, arrow=True)
    # zoom controls
    s.rect(24, 470, 26, 70, fill="#fff")
    s.text(37, 490, "+", 14, anchor="middle"); s.text(37, 512, "−", 14, anchor="middle"); s.text(37, 533, "⤢", 12, anchor="middle")
    # drawer
    s.line(690, 82, 690, 560)
    s.text(706, 108, L("Selected step", "Paso seleccionado"), 14)
    s.text(706, 134, L("Title", "Título"), 12, GREY)
    s.rect(706, 142, 214, 28, fill="#fff"); s.bar(716, 153, 130, 7, "#adb5bd")
    s.text(706, 194, L("Content", "Contenido"), 12, GREY)
    s.rect(706, 202, 214, 96, fill="#fff")
    for k, wd in enumerate((190, 176, 184, 150, 90)):
        s.bar(716, 214 + k * 16, wd)
    s.text(706, 322, L("Type", "Tipo"), 12, GREY)
    for k, (lab, col) in enumerate(((L("Base", "Base"), BLUE), (L("Key step", "Paso clave"), YELLOW), (L("Result", "Resultado"), GREEN))):
        s.rect(706 + k * 72, 330, 66, 24, fill=col if k == 1 else "#fff", rx=12)
        s.text(739 + k * 72, 347, lab, 11, anchor="middle")
    s.text(706, 380, L("Steps that depend on it", "Pasos que dependen de él"), 12, GREY)
    for k in range(2):
        s.dot(712, 398 + k * 20, 3, GREY); s.bar(722, 395 + k * 20, 120 - k * 30)
    s.text(706, 470, L("Saved automatically", "Guardado automático"), 12, GREY)
    s.dot(840 if lang == "en" else 848, 466, 5, GREEN, INK)
    s.button(706, 506, 100, L("Edit", "Editar"))
    s.button(816, 506, 104, L("Delete", "Eliminar"), "#ffa8a8")
    save_wire(s, "lesson-graph")


def dupely(lang):
    cli, back, src = L("Clients", "Clientes"), "Backend", L("Sources", "Fuentes")
    ext = (L("Browser extension", "Extensión"), "Chrome · Brave")
    mob = (L("Mobile app", "App móvil"), "iOS · Android")
    api = ("API", "FastAPI · Socket.IO")
    red = ("Redis", L("cache · locks", "caché · locks"))
    pg = ("PostgreSQL", L("users · products", "usuarios · productos"))
    ven = (L("Vendor layer", "Capa de vendors"), L("fallback by priority", "fallback por prioridad"))
    off = (L("Official APIs", "APIs oficiales"), L("where they exist", "donde existen"))
    scr = ("Scraping", "Oxylabs · Bright Data")

    s = Svg(940, 480, lang, 21)
    s.group(10, 40, 200, 420, cli)
    s.group(250, 40, 430, 420, back)
    s.group(730, 40, 200, 420, src)
    s.box(25, 120, 170, 64, ext[0], PURPLE, ext[1])
    s.box(25, 290, 170, 64, mob[0], PURPLE, mob[1])
    s.box(270, 205, 170, 64, api[0], BLUE, api[1])
    s.box(490, 70, 170, 64, red[0], GREEN, red[1])
    s.box(490, 205, 170, 64, pg[0], GREEN, pg[1])
    s.box(490, 340, 170, 64, ven[0], BLUE, ven[1])
    s.box(745, 150, 170, 64, off[0], PURPLE, off[1])
    s.box(745, 340, 170, 64, scr[0], PURPLE, scr[1])
    s.arrow(195, 152, 268, 222)
    s.arrow(195, 322, 268, 252)
    s.arrow(440, 220, 488, 112)
    s.arrow(440, 237, 488, 237)
    s.arrow(440, 254, 488, 362)
    s.arrow(660, 360, 743, 192)
    s.arrow(660, 380, 743, 374)
    s.save("dupely", "wide")

    s = Svg(468, 700, lang, 22)
    s.group(10, 30, 448, 100, cli)
    s.group(10, 180, 448, 350, back)
    s.group(10, 580, 448, 100, src)
    s.box(24, 48, 200, 64, ext[0], PURPLE, ext[1])
    s.box(244, 48, 200, 64, mob[0], PURPLE, mob[1])
    s.box(134, 198, 200, 64, api[0], BLUE, api[1])
    s.box(24, 320, 200, 64, red[0], GREEN, red[1])
    s.box(244, 320, 200, 64, pg[0], GREEN, pg[1])
    s.box(134, 442, 200, 64, ven[0], BLUE, ven[1])
    s.box(24, 598, 200, 64, off[0], PURPLE, off[1])
    s.box(244, 598, 200, 64, scr[0], PURPLE, scr[1])
    s.arrow(124, 112, 200, 196)
    s.arrow(344, 112, 268, 196)
    s.arrow(190, 262, 124, 318)
    s.arrow(278, 262, 344, 318)
    s.arrow(234, 262, 234, 440)
    s.arrow(190, 506, 124, 596)
    s.arrow(278, 506, 344, 596)
    s.save("dupely", "tall")


for lang in ("en", "es"):
    task_platform(lang)
    recorder(lang)
    flowchart(lang)
    wire_task_platform(lang)
    wire_recorder(lang)
    wire_flowchart(lang)
    dupely(lang)
