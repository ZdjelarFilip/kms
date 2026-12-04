"""Find candidate photos and put them on the photo-staging branch for review (nothing goes on the site from here).

1. Portraits of organ members without one: searches the klub-kms.si media library by surname.
2. Recent event photos: the first photo of given Instagram posts (KMŠ and Pisarna), via the post's
   public preview (og:image) or its embed page. The caption's photographer credit is kept.
Output: staging/team/*, staging/ig/*, staging/REPORT.txt
"""
import html, json, pathlib, re, urllib.parse, urllib.request

ROOT = pathlib.Path(__file__).resolve().parent.parent
OUT = ROOT / 'staging'
(OUT / 'team').mkdir(parents=True, exist_ok=True)
(OUT / 'ig').mkdir(parents=True, exist_ok=True)
UA = {'User-Agent': 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131 Safari/537.36',
      'Accept-Language': 'sl,en;q=0.8'}
report = []


def get(url, binary=False):
    req = urllib.request.Request(url, headers=UA)
    with urllib.request.urlopen(req, timeout=40) as r:
        data = r.read()
    return data if binary else data.decode('utf-8', 'replace')


# 1. Portraits
for name in ['Stiglic', 'Štiglic', 'Jarc', 'Maric', 'Marić', 'Bosnar', 'Sotlar', 'Kolbic', 'Kolbič']:
    try:
        items = json.loads(get('https://www.klub-kms.si/wp-json/wp/v2/media?per_page=50&search=' + urllib.parse.quote(name)))
    except Exception as e:
        report.append(f'team {name}: ERROR {e}')
        continue
    imgs = [m for m in items if m.get('mime_type', '').startswith('image/')]
    report.append(f'team {name}: {len(imgs)} images')
    for m in imgs:
        url = m['source_url']
        fn = OUT / 'team' / f"{m['date'][:10]}_{url.rsplit('/', 1)[-1]}"
        try:
            fn.write_bytes(get(url, binary=True))
            report.append(f'  {fn.name}  {m["media_details"].get("width")}x{m["media_details"].get("height")}')
        except Exception as e:
            report.append(f'  {url}: ERROR {e}')

# 2. Instagram
POSTS = {
    'DgDTN1fCJMX': 'SK8 contest na Štuku, 20. 11. 2026 (KMŠ)',
    'DgDW9EqiPwt': 'aFTeR na Štuku, 20. 11. 2026',
    'DgS-U3VwHAG': 'Džem session vol. 2 v Pisarni, 27. 11. 2026',
    'DgDSL9xQZIc': 'Anomalo v Pisarni, 21. 11. 2026',
    'DfwwmJ5EWF4': 'Rene Grajfoner brings fellowship v Pisarni, 14. 11. 2026',
    'DfumuOfjP-r': 'DmB Projekt v Pisarni, 13. 11. 2026',
    'DfxU9GmCgMh': 'Delovne ure v Pisarni (DmB Projekt)',
    'DgX7LDsQJ2w': 'Okrašena Pisarna, december 2026',
}
for pid, label in POSTS.items():
    found, caption = None, ''
    for url in (f'https://www.instagram.com/p/{pid}/', f'https://www.instagram.com/p/{pid}/embed/captioned/'):
        try:
            page = get(url)
        except Exception as e:
            report.append(f'ig {pid}: {url} ERROR {e}')
            continue
        m = re.search(r'<meta property="og:image" content="([^"]+)"', page)
        if not m:
            m = re.search(r'class="EmbeddedMediaImage"[^>]*src="([^"]+)"', page)
        c = re.search(r'<meta property="og:description" content="([^"]*)"', page) or re.search(r'class="Caption"[^>]*>(.*?)</div>', page, re.S)
        if c:
            caption = re.sub(r'<[^>]+>', ' ', html.unescape(c.group(1)))[:400]
        if m:
            found = html.unescape(m.group(1))
            break
    if not found:
        report.append(f'ig {pid}: no image found ({label})')
        continue
    try:
        data = get(found, binary=True)
        (OUT / 'ig' / f'{pid}.jpg').write_bytes(data)
        credit = ', '.join(sorted(set(re.findall(r'(?:📸|foto|Foto|Fotke|video|📷)[^@]{0,20}(@[\w.]+)', caption)))) or '?'
        report.append(f'ig {pid}: {len(data)//1024} KB  credit {credit}  ({label})')
    except Exception as e:
        report.append(f'ig {pid}: download ERROR {e}')

(OUT / 'REPORT.txt').write_text('\n'.join(report) + '\n', encoding='utf-8')
print('\n'.join(report))
