"""Builds the Carbon IQ field guide PDFs from src/case/carbon-iq/story/fieldguide.json.

Standard library only: writes PDF objects directly, with Helvetica text, vector diagrams and link annotations.
Run: python3 scripts/build-field-guide.py
"""
import json, math, os, zlib

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
DATA = json.load(open(os.path.join(ROOT, 'src/case/carbon-iq/story/fieldguide.json'), encoding='utf-8'))
OUT = os.path.join(ROOT, 'public/carbon-iq')
W, H = 595.28, 841.89
M = 48

# Helvetica advance widths (1/1000 em) for ASCII 32..126, from the standard AFM metrics.
HW = [278,278,355,556,556,889,667,191,333,333,389,584,278,333,278,278,556,556,556,556,556,556,556,556,556,556,278,278,584,584,584,556,1015,667,667,722,722,667,611,778,722,278,500,667,556,833,722,778,667,778,722,667,611,722,667,944,667,667,611,278,278,278,469,556,333,556,556,500,556,556,278,556,556,222,222,500,222,833,556,556,556,556,333,500,278,556,500,722,500,500,500,334,260,334,584]
SUBS = {'\u2192': '->', '\u2713': '', '\u2715': '', '\u2197': '', '\u2264': '<=', '\u2265': '>='}

def clean(t):
    for k, v in SUBS.items(): t = t.replace(k, v)
    return t

def width(t, size, bold=False):
    w = 0
    for ch in clean(t):
        o = ord(ch)
        w += HW[o - 32] if 32 <= o <= 126 else 556
    return w * size / 1000 * (1.06 if bold else 1)

def wrap(t, size, maxw, bold=False):
    out, line = [], ''
    for word in clean(t).split(' '):
        test = (line + ' ' + word).strip()
        if width(test, size, bold) <= maxw: line = test
        else:
            if line: out.append(line)
            line = word
    if line: out.append(line)
    return out

def pdfstr(t):
    b = clean(t).encode('cp1252', 'replace')
    return b'(' + b.replace(b'\\', b'\\\\').replace(b'(', b'\\(').replace(b')', b'\\)') + b')'

def hexrgb(h):
    h = h.lstrip('#'); return tuple(int(h[i:i + 2], 16) / 255 for i in (0, 2, 4))

def lum(h):
    def ch(c): return c / 12.92 if c <= 0.04045 else ((c + 0.055) / 1.055) ** 2.4
    r, g, b = (ch(x) for x in hexrgb(h)); return 0.2126 * r + 0.7152 * g + 0.0722 * b

def ratio(a, b):
    x, y = lum(a), lum(b); c = (max(x, y) + .05) / (min(x, y) + .05)
    return f'{math.floor(c * 100) / 100:.2f}:1', c

class Page:
    def __init__(self):
        self.ops, self.links = [], []
    def color(self, h, stroke=False):
        r, g, b = hexrgb(h); self.ops.append(f'{r:.3f} {g:.3f} {b:.3f} {"RG" if stroke else "rg"}'.encode())
    def rect(self, x, y, w, h, fill='#ffffff', stroke=None, lw=0.6):
        if fill: self.color(fill)
        if stroke: self.color(stroke, True); self.ops.append(f'{lw} w'.encode())
        op = 'B' if fill and stroke else ('f' if fill else 'S')
        self.ops.append(f'{x:.2f} {H - y - h:.2f} {w:.2f} {h:.2f} re {op}'.encode())
    def line(self, x1, y1, x2, y2, c='#c6c6c6', lw=0.6):
        self.color(c, True); self.ops.append(f'{lw} w {x1:.2f} {H - y1:.2f} m {x2:.2f} {H - y2:.2f} l S'.encode())
    def circle(self, cx, cy, r, fill):
        k = 0.5523 * r; y = H - cy; self.color(fill)
        self.ops.append((f'{cx + r:.2f} {y:.2f} m {cx + r:.2f} {y + k:.2f} {cx + k:.2f} {y + r:.2f} {cx:.2f} {y + r:.2f} c '
                         f'{cx - k:.2f} {y + r:.2f} {cx - r:.2f} {y + k:.2f} {cx - r:.2f} {y:.2f} c '
                         f'{cx - r:.2f} {y - k:.2f} {cx - k:.2f} {y - r:.2f} {cx:.2f} {y - r:.2f} c '
                         f'{cx + k:.2f} {y - r:.2f} {cx + r:.2f} {y - k:.2f} {cx + r:.2f} {y:.2f} c f').encode())
    def text(self, x, y, t, size=10, c='#171A22', bold=False, align='left'):
        if align == 'center': x -= width(t, size, bold) / 2
        if align == 'right': x -= width(t, size, bold)
        self.color(c)
        self.ops.append(b'BT /' + (b'F2' if bold else b'F1') + f' {size} Tf {x:.2f} {H - y:.2f} Td '.encode() + pdfstr(t) + b' Tj ET')
    def para(self, x, y, t, size, maxw, c='#171A22', lead=1.45, bold=False):
        for i, l in enumerate(wrap(t, size, maxw, bold)): self.text(x, y + i * size * lead, l, size, c, bold)
        return y + len(wrap(t, size, maxw, bold)) * size * lead
    def link(self, x, y, w, h, url):
        self.links.append((x, H - y - h, x + w, H - y, url))

BLUE, INK, MUTED, GREY, PANEL, PINK = '#0f62fe', '#171A22', '#5f6470', '#8b8f99', '#f7f8fa', '#ee5396'

def diagram(p, sid, x, y, w, h):
    p.rect(x, y, w, h, PANEL)
    cx = x + w / 2
    if sid == 'anatomy':
        bx, by = cx - 130, y + 86
        p.rect(bx, by, 260, 48, BLUE); p.text(bx + 16, by + 29, 'Create project', 14, '#ffffff'); p.text(bx + 238, by + 30, '+', 16, '#ffffff')
        p.line(bx + 278, by, bx + 278, by + 48, PINK); p.text(bx + 284, by + 28, '48px', 9, MUTED)
        for n, (tx, ty, lx, ly, lab) in enumerate([(bx + 16, by - 30, bx + 30, by, 'Label, left-aligned'), (bx + 240, by - 30, bx + 240, by, 'Icon, 16px'), (cx, by + 82, cx, by + 48, 'Container, square corners')], 1):
            p.line(lx, ly, tx, ty, '#b9bdc7'); p.circle(tx, ty, 9, BLUE); p.text(tx, ty + 3.5, str(n), 9, '#ffffff', align='center'); p.text(tx + 14, ty + 3.5, lab, 9, MUTED)
    elif sid == 'spacing':
        vals = [2, 4, 8, 12, 16, 24, 32, 40, 48, 64]; base = y + h - 40
        p.text(x + 24, y + 28, '$spacing-01 to $spacing-10 (px)', 9, MUTED)
        for i, v in enumerate(vals):
            bx = x + 30 + i * (w - 60) / 10; p.rect(bx, base - v * 2, 20, v * 2, '#f6c4d9'); p.text(bx + 10, base + 14, str(v), 8.5, MUTED, align='center'); p.text(bx + 10, base + 26, f'{i + 1:02d}', 7.5, GREY, align='center')
    elif sid == 'color':
        sw = [('#0f62fe', '$button-primary', 'Blue 60'), ('#161616', '$text-primary', 'Gray 100'), ('#525252', '$text-secondary', 'Gray 70'), ('#6f6f6f', '$text-helper', 'Gray 60')]
        for i, (c, k, n) in enumerate(sw):
            sx = x + 20 + i * (w - 40) / 4; p.rect(sx, y + 20, 100, 54, c); p.text(sx, y + 88, k, 8.5, INK); p.text(sx, y + 100, f'{n} {c}', 8, MUTED)
        for i, c in enumerate(['#6f6f6f', '#a8a8a8']):
            r, v = ratio(c, '#ffffff'); bx = x + 20 + i * (w - 40) / 2
            p.rect(bx, y + 124, (w - 60) / 2, 72, '#ffffff', '#e0e0e0'); p.text(bx + 14, y + 152, 'Helper text', 13, c); p.text(bx + 14, y + 178, f'{r}  {"passes" if v >= 4.5 else "fails"} 4.5:1', 9, MUTED)
    elif sid == 'access':
        cells = [('4.5:1', 'Small text. 3:1 for large text and UI graphics.'), ('Not colour alone', 'Pair colour with an icon or text.'), ('Visible focus', 'Every interactive element, using $focus.'), ('Visible labels', 'A label above the field, not a placeholder.')]
        for i, (k, v) in enumerate(cells):
            bx, byy = x + 20 + (i % 2) * (w - 40) / 2, y + 18 + (i // 2) * 96
            p.rect(bx, byy, (w - 60) / 2, 84, '#ffffff', '#e0e0e0'); p.text(bx + 14, byy + 30, k, 15, BLUE if i == 0 else INK); p.para(bx + 14, byy + 52, v, 9, (w - 60) / 2 - 28, MUTED)
    elif sid == 'choice':
        p.rect(cx - 120, y + 18, 240, 46, '#ffffff', '#e0e0e0'); p.text(cx, y + 38, 'Does the change take effect', 11, INK, align='center'); p.text(cx, y + 54, 'immediately?', 11, INK, align='center')
        p.line(cx - 60, y + 64, cx - 130, y + 104, '#b9bdc7'); p.line(cx + 60, y + 64, cx + 130, y + 104, '#b9bdc7')
        p.text(cx - 112, y + 86, 'yes', 9, MUTED); p.text(cx + 100, y + 86, 'no', 9, MUTED)
        p.rect(cx - 210, y + 108, 160, 90, '#eaf6f2'); p.text(cx - 192, y + 160, 'Toggle', 14, INK); p.para(cx - 192, y + 178, 'Changes a setting now', 8.5, 130, MUTED)
        p.rect(cx + 50, y + 108, 160, 90, '#f1eeff'); p.text(cx + 68, y + 160, 'Checkbox', 14, INK); p.para(cx + 68, y + 178, 'Submitted with a form', 8.5, 130, MUTED)
    else:
        p.text(x + 24, y + 26, 'One-off values', 9, MUTED); p.text(cx + 14, y + 26, 'Tokens', 9, MUTED)
        for i, (ox, oy, ww, c) in enumerate([(0, 40, 56, '#3d70e0'), (24, 62, 88, '#4a7cf0'), (0, 102, 108, '#0f62fe'), (36, 130, 72, '#2d6be6')]):
            p.rect(x + 24 + ox, y + oy, ww * 1.6, 14, c)
        for i in range(4): p.rect(cx + 14, y + 40 + i * 36, 170, 14, BLUE)
        p.text(x + 24, y + h - 18, 'Similar is not the same', 9, MUTED); p.text(cx + 14, y + h - 18, 'One source, one rhythm', 9, MUTED)

def header(p, right):
    p.text(M, 40, 'CARBON IQ  -  FIELD GUIDE', 7.5, GREY); p.text(W - M, 40, right, 7.5, GREY, align='right'); p.line(M, 50, W - M, 50, '#e0e0e0')

def footer(p):
    yy = H - 58; p.line(M, yy - 12, W - M, yy - 12, '#e0e0e0')
    p.para(M, yy, DATA['disclaimer'], 7.5, W - 2 * M, GREY)

def sheet_page(s):
    p = Page(); header(p, f'Sheet {s["n"]} of {len(DATA["sheets"])}')
    p.text(M, 88, s['kicker'], 10, BLUE)
    p.text(M, 122, s['title'], 26, INK)
    y = p.para(M, 148, s['lede'], 11, W - 2 * M, MUTED) + 10
    diagram(p, s['id'], M, y, W - 2 * M, 220); y += 244
    for k, v in s['facts']:
        p.line(M, y, W - M, y, '#e0e0e0'); p.text(M, y + 18, k, 10, INK, bold=True)
        y = max(y + 30, p.para(M + 140, y + 18, v, 10, W - 2 * M - 140, '#3d4252')) + 6
    p.line(M, y, W - M, y, '#e0e0e0'); y += 26
    p.text(M, y, 'Sources', 9, MUTED, bold=True); y += 16
    for label, url in s['sources']:
        p.text(M, y, label, 9.5, INK); p.text(M + 190, y, url, 9, BLUE); p.link(M + 190, y - 9, width(url, 9), 12, url); y += 15
    footer(p); return p

def cover_page():
    p = Page(); header(p, 'Original educational summaries')
    p.text(M, 150, 'Carbon', 54, INK); p.text(M, 206, 'field guide', 54, '#8b8f99')
    y = p.para(M, 250, 'Six short, original summaries of public IBM Carbon Design System and WCAG guidance, written for the Carbon IQ case study.', 13, 380, MUTED) + 30
    for s in DATA['sheets']:
        p.line(M, y, W - M, y, '#e0e0e0'); p.text(M, y + 22, s['n'], 10, BLUE); p.text(M + 40, y + 22, s['title'], 14, INK); p.text(W - M, y + 22, s['kicker'], 9, MUTED, align='right'); y += 36
    p.line(M, y, W - M, y, '#e0e0e0')
    p.text(M, y + 40, 'Official source: carbondesignsystem.com', 10, BLUE); p.link(M + width('Official source: ', 10), y + 30, width('carbondesignsystem.com', 10), 12, 'https://carbondesignsystem.com/')
    footer(p); return p

def write(pages, path):
    objs = []
    def add(b): objs.append(b); return len(objs)
    f1 = add(b'<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica /Encoding /WinAnsiEncoding >>')
    f2 = add(b'<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold /Encoding /WinAnsiEncoding >>')
    pages_id = len(objs) + 1; objs.append(None)
    kids = []
    for pg in pages:
        data = zlib.compress(b'\n'.join(pg.ops))
        cid = add(b'<< /Length %d /Filter /FlateDecode >>\nstream\n' % len(data) + data + b'\nendstream')
        annots = [add(b'<< /Type /Annot /Subtype /Link /Rect [%.2f %.2f %.2f %.2f] /Border [0 0 0] /A << /S /URI /URI ' % (a, b, c, d) + pdfstr(u) + b' >> >>') for a, b, c, d, u in pg.links]
        ann = (b' /Annots [' + b' '.join(b'%d 0 R' % i for i in annots) + b']') if annots else b''
        kids.append(add(b'<< /Type /Page /Parent %d 0 R /MediaBox [0 0 %.2f %.2f] /Resources << /Font << /F1 %d 0 R /F2 %d 0 R >> >> /Contents %d 0 R' % (pages_id, W, H, f1, f2, cid) + ann + b' >>'))
    objs[pages_id - 1] = b'<< /Type /Pages /Kids [' + b' '.join(b'%d 0 R' % k for k in kids) + b'] /Count %d >>' % len(kids)
    info = add(b'<< /Title ' + pdfstr('Carbon field guide - original educational summaries') + b' /Author ' + pdfstr('Chandana Keerthi Pediredla') + b' /Subject ' + pdfstr('Summaries of public Carbon Design System guidance. Not an official IBM document.') + b' >>')
    cat = add(b'<< /Type /Catalog /Pages %d 0 R >>' % pages_id)
    out = bytearray(b'%PDF-1.4\n%\xe2\xe3\xcf\xd3\n'); offs = []
    for i, o in enumerate(objs, 1): offs.append(len(out)); out += b'%d 0 obj\n' % i + o + b'\nendobj\n'
    x = len(out); out += b'xref\n0 %d\n0000000000 65535 f \n' % (len(objs) + 1)
    for o in offs: out += b'%010d 00000 n \n' % o
    out += b'trailer\n<< /Size %d /Root %d 0 R /Info %d 0 R >>\nstartxref\n%d\n%%%%EOF\n' % (len(objs) + 1, cat, info, x)
    open(path, 'wb').write(out)

os.makedirs(OUT, exist_ok=True)
write([cover_page()] + [sheet_page(s) for s in DATA['sheets']], os.path.join(OUT, 'carbon-field-guide.pdf'))
for s in DATA['sheets']: write([sheet_page(s)], os.path.join(OUT, f'carbon-field-guide-{s["id"]}.pdf'))
print('\n'.join(sorted(os.listdir(OUT))))
