import base64
import io
import os
import urllib.request

from PIL import Image

imgs = {
    'hero': 'https://www.codebuff.com/api/v1/generate-image/b66ac231-6119-47a8-a6c4-b4e959b10834.jpg',
    'king': 'https://www.codebuff.com/api/v1/generate-image/6d31099e-88a9-4ba4-98b9-db66308e9cd7.jpg',
    'double': 'https://www.codebuff.com/api/v1/generate-image/69bb7ad9-6b28-41af-86a3-8dd5f13477a5.jpg',
    'breakfast': 'https://www.codebuff.com/api/v1/generate-image/aaa95ef7-6fcd-4362-a338-3d57bb450a1e.jpg',
}

out = 'yoye-guesthouse/img'
os.makedirs(out, exist_ok=True)
for name, url in imgs.items():
    req = urllib.request.Request(url, headers={'User-Agent': 'Mozilla/5.0'})
    data = urllib.request.urlopen(req, timeout=90).read()
    im = Image.open(io.BytesIO(data)).convert('RGB')
    w, h = im.size
    if w > 1000:
        im = im.resize((1000, round(h * 1000 / w)), Image.LANCZOS)
    im.save(out + '/' + name + '.webp', 'WEBP', quality=80, method=6)
    print('saved', name, im.size)

b64 = ''.join(open('yoye-guesthouse/_build/logo.b64').read().split())
open(out + '/logo.webp', 'wb').write(base64.b64decode(b64))
print('saved logo', os.path.getsize(out + '/logo.webp'))

page = ''.join(open('yoye-guesthouse/_build/p%d.txt' % i, encoding='utf-8').read() for i in range(1, 7))
open('yoye-guesthouse/index.html', 'w', encoding='utf-8').write(page)
print('page bytes', len(page.encode('utf-8')))

hub = open('index.html', encoding='utf-8').read()
if 'yoye-guesthouse/' not in hub:
    section = open('yoye-guesthouse/_build/hub.txt', encoding='utf-8').read()
    marker = '  <section class="braai-demo" id="braai-demo"'
    if marker not in hub:
        raise SystemExit('hub marker not found')
    hub = hub.replace(marker, section + marker, 1)
    open('index.html', 'w', encoding='utf-8').write(hub)
    print('hub patched')

for i in range(1, 7):
    os.remove('yoye-guesthouse/_build/p%d.txt' % i)
os.remove('yoye-guesthouse/_build/logo.b64')
os.remove('yoye-guesthouse/_build/hub.txt')
os.rmdir('yoye-guesthouse/_build')
os.remove('build_yoye.py')
print('build done')
