"""Импорт текста и встроенных PNG/JPEG из DOCX с раздельной загрузкой рукописей и изображений."""
from pathlib import Path
from zipfile import ZipFile
import xml.etree.ElementTree as ET
import json, posixpath, hashlib, io, re
from PIL import Image, ImageOps
GENERATED = None
ROOT = Path(__file__).resolve().parent
W = '{http://schemas.openxmlformats.org/wordprocessingml/2006/main}'
A = '{http://schemas.openxmlformats.org/drawingml/2006/main}'
R = '{http://schemas.openxmlformats.org/officeDocument/2006/relationships}'
V = '{urn:schemas-microsoft-com:vml}'

def store_image(data, suffix):
    # Preserve full resolution; only use WebP if smaller. PNG uses lossless compression.
    original = data
    ext = suffix.lower()
    if ext != '.gif':
        try:
            with Image.open(io.BytesIO(data)) as im:
                if not getattr(im, 'is_animated', False):
                    im = ImageOps.exif_transpose(im)
                    im = im.convert('RGBA' if 'A' in im.getbands() or 'transparency' in im.info else 'RGB')
                    out = io.BytesIO()
                    im.save(out, format='WEBP', lossless=ext == '.png', quality=92, method=4)
                    if len(out.getvalue()) < len(data):
                        data, ext = out.getvalue(), '.webp'
        except (OSError, ValueError):
            data = original
    name = hashlib.sha256(data).hexdigest() + ext
    dest = GENERATED / 'images' / name
    if not dest.exists(): dest.write_bytes(data)
    return 'generated/images/' + name

def read_doc(path):
    with ZipFile(path) as z:
        tree = ET.fromstring(z.read('word/document.xml'))
        rels = {}
        if 'word/_rels/document.xml.rels' in z.namelist():
            for rel in ET.fromstring(z.read('word/_rels/document.xml.rels')):
                if rel.get('TargetMode') != 'External' and rel.get('Type','').endswith('/image'):
                    target = rel.get('Target','')
                    rels[rel.get('Id')] = target.lstrip('/') if target.startswith('/') else posixpath.normpath(posixpath.join('word',target))
        blocks = []
        title = None
        for p in tree.iter(W+'p'):
            items = []; text = []
            def flush():
                s = ''.join(text); text.clear()
                if s.strip(): items.append({'type':'text','text':s})
            for node in p.iter():
                if node.tag == W+'t': text.append(node.text or '')
                elif node.tag == W+'tab': text.append('\t')
                elif node.tag == W+'br': text.append('\n')
                elif node.tag in (A+'blip', V+'imagedata'):
                    target = rels.get(node.get(R+'embed') or node.get(R+'id'))
                    if not target: continue
                    mime = {'.png':'image/png','.jpg':'image/jpeg','.jpeg':'image/jpeg','.gif':'image/gif','.webp':'image/webp'}.get(Path(target).suffix.lower())
                    if not mime: continue
                    flush()
                    src = store_image(z.read(target), Path(target).suffix)
                    items.append({'type':'image','src':src})
            flush()
            if title is None and items and all(i['type']=='text' for i in items):
                title = ' '.join(i['text'] for i in items); continue
            blocks.extend(items)
        return title or path.stem, blocks

def build():
    global GENERATED
    GENERATED = ROOT / 'generated'
    (GENERATED / 'images').mkdir(parents=True, exist_ok=True)
    (GENERATED / 'manuscripts').mkdir(parents=True, exist_ok=True)
    docs=[]
    for kind in ('lore','kirdan','izua','immit','aarazim'):
        for path in sorted((ROOT/'documents'/kind).glob('*.docx')):
            if path.name.startswith('~$'): continue
            title, blocks = read_doc(path)
            if not blocks: continue
            payload = 'window.BABYLON_MANUSCRIPTS[' + json.dumps(path.stem, ensure_ascii=False) + '] = ' + json.dumps(blocks, ensure_ascii=False) + ';\n'
            name = hashlib.sha256(payload.encode('utf-8')).hexdigest() + '.js'
            (GENERATED / 'manuscripts' / name).write_text(payload, encoding='utf-8')
            original_path = path.relative_to(ROOT).as_posix()
            from urllib.parse import quote
            docs.append(dict(id=path.stem,title=title,type=kind,path=quote(original_path, safe='/')+'?v='+hashlib.sha256(path.read_bytes()).hexdigest()[:16],content='generated/manuscripts/'+name))
    if len({d['id'] for d in docs}) != len(docs): raise ValueError('Duplicate DOCX filenames: use unique names across folders.')
    target=ROOT/'catalog.js'
    content='const DOCUMENTS = '+json.dumps(docs,ensure_ascii=False,indent=2)+';\n'
    if not target.exists() or target.read_text(encoding='utf-8') != content:
        tmp=target.with_suffix('.tmp'); tmp.write_text(content,encoding='utf-8'); tmp.replace(target)
    # Version assets in HTML, including the catalog, without changing the site URL.
    html = ROOT / 'index.html'
    page = html.read_text(encoding='utf-8')
    for asset in ('catalog.js', 'script.js', 'style.css'):
        version = hashlib.sha256((ROOT / asset).read_bytes()).hexdigest()[:16]
        page = re.sub(r'(["\'])'+re.escape(asset)+r'(?:\?v=[a-f0-9]+)?\1', lambda m: m.group(1)+asset+'?v='+version+m.group(1), page)
    html.write_text(page, encoding='utf-8')
    # Remove obsolete generated assets after successful generation.
    keep = {d['content'] for d in docs}
    for d in docs:
        payload = (ROOT / d['content']).read_text(encoding='utf-8')
        keep.update(re.findall(r'generated/images/[a-f0-9]+\.[a-z]+', payload))
    for folder in ('images','manuscripts'):
        for f in (GENERATED / folder).iterdir():
            if f.is_file() and f.relative_to(ROOT).as_posix() not in keep: f.unlink()
    return len(docs)
if __name__=='__main__': print(f'Imported: {build()}')
