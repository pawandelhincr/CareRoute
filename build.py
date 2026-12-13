from pathlib import Path
import base64,json,mimetypes,shutil
assets={}
for p in Path('public').rglob('*'):
 if p.is_file():
  key='/'+str(p.relative_to('public')).removesuffix('index.html')
  assets[key]=[mimetypes.guess_type(str(p))[0],base64.b64encode(p.read_bytes()).decode() if p.suffix=='.webp' else p.read_text()]
Path('dist/server/index.js').write_text('const files='+json.dumps(assets)+';\n'+Path('worker.mjs').read_text())
shutil.copy('.openai/hosting.json','dist/.openai/')
shutil.copytree('drizzle','dist/drizzle',dirs_exist_ok=True)
