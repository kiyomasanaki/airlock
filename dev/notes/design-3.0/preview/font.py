from fontTools.ttLib import TTFont
from fontTools.varLib import instancer
from fontTools import subset
import os
src = '/home/brian/www-wsl/_5_github_dev_open_source/airlock/fonts/Inter/Inter-VariableFont_opsz,wght.ttf'
f = TTFont(src)
print('axes', [(a.axisTag, a.minValue, a.maxValue) for a in f['fvar'].axes])
f = instancer.instantiateVariableFont(f, {'opsz': 14, 'wght': (400, 800)})
f.save('inter-tmp.ttf')
opts = subset.Options(); opts.flavor = 'woff2'
opts.layout_features = ['kern', 'liga', 'calt', 'ccmp', 'locl', 'mark', 'mkmk', 'tnum', 'case', 'cv11', 'ss03']
opts.name_IDs = ['*']; opts.notdef_outline = True
ranges = [(0x0, 0x24F), (0x259, 0x259), (0x2BB, 0x2BC), (0x2C6, 0x2DC), (0x300, 0x36F), (0x400, 0x45F), (0x490, 0x4B1),
          (0x1E00, 0x1EFF), (0x2000, 0x206F), (0x20AC, 0x20AC), (0x2122, 0x2122), (0x2190, 0x2193), (0x2212, 0x2215), (0xFFFD, 0xFFFD)]
u = [c for a, b in ranges for c in range(a, b + 1)]
s = subset.Subsetter(opts); ft = TTFont('inter-tmp.ttf'); s.populate(unicodes=u); s.subset(ft)
ft.flavor = 'woff2'; ft.save('../fonts/inter-latin-cyr-wght.woff2')
print(os.path.getsize('../fonts/inter-latin-cyr-wght.woff2') // 1024, 'KB')
