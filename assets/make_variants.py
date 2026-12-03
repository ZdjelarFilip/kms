"""Make responsive WebP variants of every photo in public/img (not team portraits or logos).
public/img/w/<name>-480.webp, -960.webp, -1440.webp (never upscaled). Runs in GitHub Actions (ImageMagick)."""
import pathlib, subprocess

root = pathlib.Path(__file__).resolve().parent.parent
src_dir = root / 'public' / 'img'
out = src_dir / 'w'
out.mkdir(exist_ok=True)
for jpg in sorted(src_dir.glob('*.jpg')):
    if jpg.name == 'og.jpg':
        continue
    for w in (480, 960, 1440):
        dest = out / f'{jpg.stem}-{w}.webp'
        subprocess.run(['convert', str(jpg), '-resize', f'{w}x>', '-strip', '-quality', '72', str(dest)], check=True)
        print(dest.relative_to(root), dest.stat().st_size // 1024, 'KB')
