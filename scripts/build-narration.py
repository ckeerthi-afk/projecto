"""Writes docs/carbon-iq/13_Interview_Narration.md from the narration the interview mode uses."""
import json, os
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
d = json.load(open(os.path.join(ROOT, 'src/case/carbon-iq/story/narration.json'), encoding='utf-8'))
tot = sum(s['seconds'] for s in d['scenes'])
mm = lambda s: f"{s // 60}:{s % 60:02d}"
out = ['# 13 — Interview Narration', '',
       'Generated from `src/case/carbon-iq/story/narration.json`, the same source the interview mode reads. Edit the JSON, then run `python3 scripts/build-narration.py`.', '',
       f'**Total:** about {mm(tot)} across {len(d["scenes"])} scenes. Text in `{{CONFIRM: …}}` appears highlighted in your speaker notes only, never on the public page. Replace it with the real fact before presenting.', '',
       '**Controls:** → / Space next · ← back · Home / End · N notes · Speaker view opens a separate window for a second screen · Esc exits.', '']
act = None
for i, s in enumerate(d['scenes'], 1):
    if s['act'] != act:
        act = s['act']; out += ['', f'## {d["acts"][act]}', '']
    out += [f'### {i:02d} · {s["title"]} — ~{mm(s["seconds"])}', '', s['say'], '']
open(os.path.join(ROOT, 'docs/carbon-iq/13_Interview_Narration.md'), 'w', encoding='utf-8').write('\n'.join(out))
print('ok', mm(tot))
