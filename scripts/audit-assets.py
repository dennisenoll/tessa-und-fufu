from PIL import Image, ImageDraw
from pathlib import Path
import json,subprocess
files=sorted(p for p in Path('src/assets').iterdir() if p.suffix.lower() in ['.png','.jpg','.webp','.ico'])
rows=[]
sheet=Image.new('RGB',(1000,((len(files)+4)//5)*155),'#313343');d=ImageDraw.Draw(sheet)
for i,p in enumerate(files):
 with Image.open(p) as source:
  source.load(); im=source.convert('RGBA'); alpha=im.getchannel('A')
  rows.append(dict(file=p.name,width=im.width,height=im.height,bytes=p.stat().st_size,alpha_extrema=alpha.getextrema(),content_bbox=alpha.getbbox()))
  im.thumbnail((190,123)); x=(i%5)*200;y=(i//5)*155
  sheet.paste(im,(x+(200-im.width)//2,y),im);d.text((x+3,y+127),p.name[:27],fill='white')
Path('docs').mkdir(exist_ok=True)
Path('docs/asset-audit.json').write_text(json.dumps(rows,ensure_ascii=False,indent=2),encoding='utf-8')
Path('tmp/qa').mkdir(parents=True,exist_ok=True)
sheet.save('tmp/qa/assets-final.jpg')
print(f'{len(rows)} image files decoded and inventoried.')
