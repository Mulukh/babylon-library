"""Импорт текста и встроенных PNG/JPEG из DOCX без сторонних библиотек."""
from pathlib import Path
from zipfile import ZipFile
import xml.etree.ElementTree as ET
import json, base64, posixpath
ROOT = Path(__file__).resolve().parent
W = '{http://schemas.openxmlformats.org/wordprocessingml/2006/main}'
A = '{http://schemas.openxmlformats.org/drawingml/2006/main}'
R = '{http://schemas.openxmlformats.org/officeDocument/2006/relationships}'
V = '{urn:schemas-microsoft-com:vml}'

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
                    data = base64.b64encode(z.read(target)).decode('ascii')
                    items.append({'type':'image','src':f'data:{mime};base64,{data}'})
            flush()
            if title is None and items and all(i['type']=='text' for i in items):
                title = ' '.join(i['text'] for i in items); continue
            blocks.extend(items)
        return title or path.stem, blocks

def build():
    docs=[]
    for kind in ('lore','kirdan','izua','immit','aarazim'):
        for path in sorted((ROOT/'documents'/kind).glob('*.docx')):
            if path.name.startswith('~$'): continue
            title, blocks = read_doc(path)
            if not blocks: continue
            docs.append(dict(id=path.stem,title=title,type=kind,paragraphs=[b['text'] for b in blocks if b['type']=='text'],blocks=blocks,path=path.relative_to(ROOT).as_posix()))
    if len({d['id'] for d in docs}) != len(docs): raise ValueError('Duplicate DOCX filenames: use unique names across folders.')
    target=ROOT/'catalog.js'
    content='const DOCUMENTS = '+json.dumps(docs,ensure_ascii=False,indent=2)+';\n'
    if not target.exists() or target.read_text(encoding='utf-8') != content:
        tmp=target.with_suffix('.tmp'); tmp.write_text(content,encoding='utf-8'); tmp.replace(target)
    return len(docs)
if __name__=='__main__': print(f'Imported: {build()}')
