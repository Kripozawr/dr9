"""Rebuild files.js after updating this static site. Runtime does not depend on Python."""
from pathlib import Path
import hashlib,json
root=Path(__file__).resolve().parent
paths=['index.html','style.css','arcade.css','ranks.css','site.js','sky.js','kyu.js','arcade.js','ranks.js','archive.js','star.svg']
paths.extend('assets/'+p.name for p in sorted((root/'assets').iterdir()) if p.name not in {'desrod9-098-01.webp','desrod9-072-01.webp'} and p.suffix in ('.webp','.mp3','.ttf','.jpg','.png','.mp4'))
if any('style-' in p or '12-kyu-' in p for p in paths) or '"id":27,' in (root/'archive.js').read_text('utf-8'):
 raise SystemExit('Обнаружена приватная копия. Не загружай её на GitHub.')
digest=hashlib.sha256()
for path in paths+['offline.js']:
 digest.update(path.encode());digest.update((root/path).read_bytes())
(root/'files.js').write_text('self.edition="'+digest.hexdigest()[:12]+'";\nself.paths='+json.dumps(paths,indent=2)+';\n','utf-8')
print(len(paths),'local files')
