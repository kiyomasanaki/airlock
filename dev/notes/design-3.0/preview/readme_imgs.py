# Builds the README images (1280x800 webp) from the 3.0 screenshot set.
import sys
from PIL import Image
ROOT = sys.argv[1]
SRC = ROOT + '/dev/notes/screenshots-3.0'
W, H = 1280, 800
for lang, out in (('en', ROOT + '/.github/readme'), ('fr', ROOT + '/.github/readme/fr')):
    s = f'{SRC}/{lang}'
    def fit(path):
        return Image.open(path).convert('RGB').resize((W, H), Image.LANCZOS)
    fit(f'{s}/store/3-queue.png').save(f'{out}/tags.webp', quality=85, method=6)
    fit(f'{s}/store/5-languages.png').save(f'{out}/languages.webp', quality=85, method=6)
    for n in ('steps', 'wide-view'):
        fit(f'{s}/readme/{n}.webp').save(f'{out}/{n}.webp', quality=85, method=6)
    # reminder: the page is 16:9, padded to 16:10 with its own background (card stays bottom right)
    r = Image.open(f'{s}/raw/reminder.png').convert('RGB')
    canvas = Image.new('RGB', (r.width, r.width * 10 // 16), r.getpixel((5, 5)))
    canvas.paste(r, (0, canvas.height - r.height))
    canvas.resize((W, H), Image.LANCZOS).save(f'{out}/reminder.webp', quality=85, method=6)
    # demo: the six Store slides as a slideshow
    names = ['1-capture', '2-decision', '3-queue', '4-themes', '5-languages', '6-wide-view']
    frames = [fit(f'{s}/store/{n}.png') for n in names]
    frames[0].save(f'{out}/demo.webp', save_all=True, append_images=frames[1:], duration=3000, loop=0,
                   quality=80, method=6)
    print(lang, 'ok')
