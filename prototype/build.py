from pathlib import Path
from html.parser import HTMLParser
from urllib.parse import unquote
import re, json, base64
HERE = Path(__file__).resolve().parent
ROOT = HERE.parent
export = (HERE / 'design-export.html').read_text()
body = re.search(r'<body>([\s\S]*)</body>', export).group(1).strip()
body = re.sub(r'^<div[^>]*>', '', body, count=1).rsplit('</div>', 1)[0]
class PageParser(HTMLParser):
    def __init__(self):
        super().__init__(); self.pages = []
    def handle_starttag(self, tag, attrs):
        a = dict(attrs)
        if re.match(r'^\d{2} ·', a.get('data-pencil-name', '')):
            self.pages.append({'id':a['data-pencil-id'], 'name':a['data-pencil-name']})
p = PageParser(); p.feed(body)
pages = sorted(p.pages, key=lambda n:n['name'])
for url in set(re.findall(r"url\('([^']+)'\)", body)):
    decoded = unquote(url)
    candidates = [ROOT / decoded, ROOT / 'UI' / decoded]
    file = next((f for f in candidates if f.exists()), None)
    if not file:
        raise FileNotFoundError(decoded)
    mime = 'image/png' if file.suffix == '.png' else 'image/jpeg'
    encoded = base64.b64encode(file.read_bytes()).decode()
    body = body.replace(url, 'data:' + mime + ';base64,' + encoded)
shell = (HERE / 'base-shell.html').read_text()
shell = re.sub(r'<script[^>]*>[\s\S]*?</script>', '', shell)
start = re.search(r'<div\b[^>]*\bid="phone"[^>]*>', shell).end()
end = shell.index('</div><p class="demo-note">', start)
shell = shell[:start] + body + shell[end:]
css = (HERE / 'base.css').read_text() + '\n' + (HERE / 'audio-first.css').read_text()
shell = re.sub(r'<style>[\s\S]*?</style>', lambda _: '<style>' + css + '</style>', shell, count=1)
shell = shell.replace('32 个页面', '33 个页面').replace('32个设计页面', '33个设计页面')
scripts = '<script>window.PROTOTYPE_PAGES=' + json.dumps(pages, ensure_ascii=False) + ';</script>'
scripts += '<script>' + (HERE / 'runtime.js').read_text() + '</script>'
scripts += '<script>' + (HERE / 'audio-first.js').read_text() + '</script>'
shell = shell.replace('</body>', scripts + '</body>')
output = ROOT / '小小万物-交互原型.html'
output.write_text(shell)
print(f'{len(pages)} screens; {output}; {output.stat().st_size/1024/1024:.1f} MB')
