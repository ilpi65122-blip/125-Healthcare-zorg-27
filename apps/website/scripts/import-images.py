"""Download the images listed in assets-manifest.json and save them as WebP in src/assets/gen/.
Skips images that already exist. Used by .github/workflows/import-images.yml."""
import io, json, pathlib, urllib.request
from PIL import Image

root = pathlib.Path(__file__).resolve().parent.parent
out = root / 'src' / 'assets' / 'gen'
out.mkdir(parents=True, exist_ok=True)
manifest = json.loads((root / 'assets-manifest.json').read_text())
for name, url in manifest['images'].items():
    dest = out / f'{name}.webp'
    if dest.exists():
        continue
    data = urllib.request.urlopen(url, timeout=60).read()
    im = Image.open(io.BytesIO(data)).convert('RGB')
    im.save(dest, 'WEBP', quality=88, method=6)
    print(f'{name}: {im.size} -> {dest.stat().st_size // 1024} KB')
