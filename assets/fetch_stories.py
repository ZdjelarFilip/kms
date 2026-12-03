"""Bring the project stories (S KMŠ po svetu, Naše tajne, Medgeneracijska pomoč, Za medije) into the prototype.

For every post slug in assets/story-posts.txt it reads the post from the klub-kms.si REST API,
keeps the text blocks and up to five photos, resizes the photos into public/img/stories/ and
writes src/data/stories.json. Runs in GitHub Actions (needs network + ImageMagick).
"""
import html, json, pathlib, re, subprocess, tempfile, urllib.parse, urllib.request
from html.parser import HTMLParser

ROOT = pathlib.Path(__file__).resolve().parent.parent
API = 'https://www.klub-kms.si/wp-json/wp/v2'
IMG_DIR = ROOT / 'public' / 'img' / 'stories'
IMG_DIR.mkdir(parents=True, exist_ok=True)
UA = {'User-Agent': 'kms-prototype-story-fetch'}
MAX_PHOTOS = 5


def get(url):
    req = urllib.request.Request(urllib.parse.quote(url, safe=':/?=&,%'), headers=UA)
    with urllib.request.urlopen(req, timeout=40) as r:
        return r.read()


class Content(HTMLParser):
    """Collects text blocks (paragraphs, headings, list items, quotes) and image URLs in order."""

    BLOCKS = {'p': 'p', 'h1': 'h', 'h2': 'h', 'h3': 'h', 'h4': 'h', 'h5': 'h', 'li': 'li', 'blockquote': 'quote'}

    def __init__(self):
        super().__init__(convert_charrefs=True)
        self.blocks, self.images = [], []
        self.stack, self.buf, self.skip = [], [], 0

    def handle_starttag(self, tag, attrs):
        a = dict(attrs)
        if tag in ('script', 'style', 'noscript'):
            self.skip += 1
        if tag == 'img':
            src = a.get('data-orig-src') or a.get('data-src') or a.get('src') or ''
            if src.startswith('http') and 'wp-content/uploads' in src:
                # Thumbnails end in -300x200.jpg: ask for the original upload.
                self.images.append(re.sub(r'-\d+x\d+(?=\.\w+$)', '', src))
        if tag == 'br' and self.stack:
            self.buf.append(' ')
        if tag in self.BLOCKS:
            self.flush()
            self.stack.append(tag)

    def handle_endtag(self, tag):
        if tag in ('script', 'style', 'noscript') and self.skip:
            self.skip -= 1
        if tag in self.BLOCKS and self.stack:
            self.flush()
            self.stack.pop()

    def handle_data(self, data):
        if not self.skip and self.stack:
            self.buf.append(data)

    def flush(self):
        text = re.sub(r'\s+', ' ', html.unescape(''.join(self.buf))).strip()
        self.buf = []
        if self.stack and len(text) > 1 and not text.startswith('['):
            kind = self.BLOCKS[self.stack[-1]]
            if not self.blocks or self.blocks[-1]['text'] != text:
                self.blocks.append({'type': kind, 'text': text})


def save_photo(url, dest, width):
    with tempfile.NamedTemporaryFile(delete=False) as tmp:
        tmp.write(get(url))
    subprocess.run(['convert', tmp.name, '-auto-orient', '-resize', f'{width}x>', '-strip',
                    '-quality', '78', '-interlace', 'Plane', str(dest)], check=True)
    w, h = subprocess.run(['identify', '-format', '%w %h', str(dest)], capture_output=True, text=True).stdout.split()
    return int(w), int(h)


stories, report = {}, []
for slug in (ROOT / 'assets' / 'story-posts.txt').read_text(encoding='utf-8').split():
    try:
        post = json.loads(get(f'{API}/posts?slug={slug}&_fields=title,date,link,content,featured_media'))[0]
    except Exception as e:
        report.append(f'FAIL {slug}: {e}')
        continue
    parser = Content()
    parser.feed(post['content']['rendered'])
    parser.flush()
    title = html.unescape(re.sub(r'<[^>]+>', '', post['title']['rendered'])).strip()
    blocks = [b for b in parser.blocks if b['text'] != title]

    urls = []
    if post.get('featured_media'):
        try:
            media = json.loads(get(f"{API}/media/{post['featured_media']}?_fields=source_url"))
            urls.append(media['source_url'])
        except Exception:
            pass
    for u in parser.images:
        if u not in urls:
            urls.append(u)

    photos = []
    for u in urls:
        if len(photos) == MAX_PHOTOS:
            break
        dest = IMG_DIR / f'{slug}-{len(photos) + 1}.jpg'
        for candidate in (u, re.sub(r'-scaled(?=\.\w+$)', '', u)):
            try:
                w, h = save_photo(candidate, dest, 1400 if not photos else 1000)
                photos.append({'src': f'stories/{dest.name}', 'w': w, 'h': h})
                break
            except Exception:
                continue

    stories[slug] = {
        'title': title,
        'date': post['date'][:10],
        'source': post['link'],
        'blocks': blocks,
        'photos': photos,
    }
    words = sum(len(b['text'].split()) for b in blocks)
    report.append(f'OK   {slug:60} {words:5} words {len(photos)} photos')

out = ROOT / 'src' / 'data' / 'stories.json'
out.write_text(json.dumps(stories, ensure_ascii=False, indent=1) + '\n', encoding='utf-8')
(IMG_DIR / 'REPORT.txt').write_text('\n'.join(report) + '\n', encoding='utf-8')
print('\n'.join(report))
