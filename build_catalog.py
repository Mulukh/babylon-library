"""Импорт DOCX без установки библиотек: читаем XML внутри ZIP."""
from pathlib import Path
from zipfile import ZipFile
import xml.etree.ElementTree as ET
import json
ROOT = Path(__file__).resolve().parent
NS = {'w': 'http://schemas.openxmlformats.org/wordprocessingml/2006/main'}
def build():
    docs = []
    for kind in ('lore', 'kirdan', 'izua', 'immit', 'aarazim'):
        for path in sorted((ROOT/'documents'/kind).glob('*.docx')):
            if path.name.startswith('~$'): continue
            with ZipFile(path) as z:
                tree = ET.fromstring(z.read('word/document.xml'))
            lines = [''.join(t.text or '' for t in p.findall('.//w:t', NS)) for p in tree.findall('.//w:p', NS)]
            lines = [s for s in lines if s.strip()]
            if not lines: continue
            docs.append(dict(id=path.stem, title=lines[0], type=kind, paragraphs=lines[1:], path=path.relative_to(ROOT).as_posix()))
    if len({d['id'] for d in docs}) != len(docs): raise ValueError('Duplicate DOCX filenames: use unique names across folders.')
    target = ROOT/'catalog.js'
    content = 'const DOCUMENTS = '+json.dumps(docs,ensure_ascii=False,indent=2)+';\n'
    if not target.exists() or target.read_text(encoding='utf-8') != content:
        tmp=target.with_suffix('.tmp'); tmp.write_text(content,encoding='utf-8'); tmp.replace(target)
    return len(docs)
if __name__ == '__main__': print(f'Imported: {build()}')
