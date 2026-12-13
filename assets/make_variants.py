"""Make responsive WebP variants of every photo in public/img (not team portraits or logos).
public/img/w/<name>-480.webp, -960.webp, -1440.webp, -2048.webp (never upscaled).
Project story photos (public/img/stories) get public/img/w/stories/<name>-480.webp, -960.webp and one at
their own width, so the srcset widths are true. Runs in GitHub Actions (ImageMagick)."""
import pathlib, subprocess

root = pathlib.Path(__file__).resolve().parent.parent
src_dir = root / 'public' / 'img'
out = src_dir / 'w'
out.mkdir(exist_ok=True)
for jpg in sorted(src_dir.glob('*.jpg')):
    if jpg.name == 'og.jpg':
        continue
    for w in (480, 960, 1440, 2048):
        dest = out / f'{jpg.stem}-{w}.webp'
        # The home page hero is the largest paint on phones: its phone sizes are encoded lighter.
        q = '68' if jpg.stem == 'publika' and w <= 960 else '82'
        subprocess.run(['convert', str(jpg), '-resize', f'{w}x>', '-strip', '-quality', q, str(dest)], check=True)
        print(dest.relative_to(root), dest.stat().st_size // 1024, 'KB')

# Story photos: 480 and 960 where smaller than the photo, plus the photo's own width.
stories_out = out / 'stories'
stories_out.mkdir(exist_ok=True)
before = after = 0
for jpg in sorted((src_dir / 'stories').glob('*.jpg')):
    width = int(subprocess.run(['identify', '-format', '%w', str(jpg)], capture_output=True, text=True).stdout)
    before += jpg.stat().st_size
    for w in sorted({x for x in (480, 960) if x < width} | {width}):
        dest = stories_out / f'{jpg.stem}-{w}.webp'
        subprocess.run(['convert', str(jpg), '-resize', f'{w}x>', '-strip', '-quality', '82', str(dest)], check=True)
        if w == width:
            after += dest.stat().st_size
print(f'stories: {before // 1024} KB as JPEG, {after // 1024} KB as full-size WebP')
