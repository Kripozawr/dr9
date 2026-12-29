"""Rebuild files.js after updating this static site. Runtime does not depend on Python."""
from pathlib import Path
import hashlib,json
root=Path(__file__).resolve().parent
paths=['index.html','style.css','arcade.css','ranks.css','site.js','sky.js','kyu.js','arcade.js','ranks.js','archive.js','star.svg']
paths.extend('assets/'+p.name for p in sorted((root/'assets').iterdir()) if p.name not in {'desrod9-098-01.webp','desrod9-072-01.webp'} and p.suffix in ('.webp','.mp3','.ttf','.jpg','.png','.mp4'))
if any('style-' in p or '12-kyu-' in p for p in paths) or '"id":27,' in (root/'archive.js').read_text('utf-8'):
 raise SystemExit('Обнаружена приватная копия. Не загружай её на GitHub.')
digest=hashlib.sha256()
sums={}
for path in paths+['offline.js']:
 data=(root/path).read_bytes()
 digest.update(path.encode());digest.update(data)
 if path in paths:sums[path]=hashlib.sha256(data).hexdigest()[:24]
(root/'files.js').write_text('self.edition="'+digest.hexdigest()[:12]+'";\nself.sums='+json.dumps(sums,separators=(',',':'))+';\nself.paths='+json.dumps(paths,indent=2)+';\n','utf-8')
print(len(paths),'local files')
