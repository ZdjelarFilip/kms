"""Download images listed in assets/image-sources.txt into public/img/, resized and stripped.
Runs in GitHub Actions (needs network + ImageMagick)."""
import subprocess, sys, unicodedata, urllib.parse, urllib.request, pathlib, tempfile

root = pathlib.Path(__file__).resolve().parent.parent
out_dir = root / 'public' / 'img'
report = []
for line in (root / 'assets' / 'image-sources.txt').read_text(encoding='utf-8').splitlines():
    if not line.strip() or line.startswith('#'):
        continue
    target, urls, width = [p.strip() for p in line.split('|')]
    dest = out_dir / target
    dest.parent.mkdir(parents=True, exist_ok=True)
    ok = False
    # WordPress may store non-ASCII file names composed (NFC) or decomposed (NFD): try both.
    candidates = []
    for u in urls.split():
        for form in ('NFC', 'NFD'):
            v = unicodedata.normalize(form, u)
            if v not in candidates:
                candidates.append(v)
    for url in candidates:
        safe = urllib.parse.quote(url, safe=':/')
        try:
            req = urllib.request.Request(safe, headers={'User-Agent': 'kms-prototype-asset-fetch'})
            with urllib.request.urlopen(req, timeout=30) as r, tempfile.NamedTemporaryFile(delete=False) as tmp:
                tmp.write(r.read())
            args = ['convert', tmp.name, '-auto-orient', '-resize', f'{width}x>', '-strip']
            args += ['-quality', '80', '-interlace', 'Plane'] if dest.suffix == '.jpg' else []
            subprocess.run(args + [str(dest)], check=True)
            dims = subprocess.run(['identify', '-format', '%wx%h', str(dest)], capture_output=True, text=True).stdout
            report.append(f'OK   {target:32} {dims:10} <- {url}')
            ok = True
            break
        except Exception as e:  # try next candidate
            report.append(f'miss {target:32} {url} ({e})')
    if not ok:
        report.append(f'FAIL {target}')
(out_dir / 'SOURCES.txt').write_text('\n'.join(report) + '\n', encoding='utf-8')
print('\n'.join(report))
