# Šriftų sumažinimas iki lietuviškų rašmenų (OFL: Playfair Display, Manrope). python subset.py <aplankas su woff2> <išvestis>
import sys, io
from fontTools.ttLib import TTFont
from fontTools.varLib.instancer import instantiateVariableFont
from fontTools import subset
src, out = sys.argv[1:3]
base = set(range(0x20, 0x7f)) | {0xA0, 0xB2, 0xB7, 0xD7, 0xD8, 0x2013, 0x2014, 0x201C, 0x201E, 0x2026, 0x20AC}
lt = {ord(c) for c in 'ĄČĘĖĮŠŲŪŽąčęėįšųūž'}
for fam, sty, name, wg in (('playfair-display', 'normal', 'playfair', (400, 500)), ('playfair-display', 'italic', 'playfair-i', 400), ('manrope', 'normal', 'manrope', (400, 700))):
    for part, cps, k in (('latin', base, 1), ('latin-ext', lt, 2)):
        f = TTFont(f'{src}/{fam}-{part}-wght-{sty}.woff2')
        miss = cps - set(f.getBestCmap())
        if miss: print(name, k, 'truksta', [hex(c) for c in miss])
        o = subset.Options(); o.layout_features = ['kern', 'mark', 'mkmk', 'ccmp', 'locl', 'lnum']
        s = subset.Subsetter(o); s.populate(unicodes=cps); s.subset(f)
        f.flavor = None; b = io.BytesIO(); f.save(b); b.seek(0)
        g = instantiateVariableFont(TTFont(b), {'wght': wg}); g.flavor = 'woff2'; g.save(f'{out}/{name}-{k}.woff2')
