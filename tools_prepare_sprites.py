from PIL import Image
from pathlib import Path
import json
root=Path(__file__).parent
src=Image.open(root/'assets/art/characters-v1.png').convert('RGBA')
out=root/'assets/art/characters'
out.mkdir(parents=True,exist_ok=True)
characters=['owner','lan','helper','customer']
actions=['idle','walk-a','walk-b','action']
W,H=src.size
for ri,char in enumerate(characters):
    for ci,action in enumerate(actions):
        x0=round(ci*W/4); x1=round((ci+1)*W/4)
        y0=round(ri*H/4); y1=round((ri+1)*H/4)
        cell=src.crop((x0,y0,x1,y1))
        alpha=cell.getchannel('A')
        bbox=alpha.getbbox()
        if not bbox:
            raise RuntimeError(f'Empty frame: {char}/{action}')
        sprite=cell.crop(bbox)
        # Preserve source alpha, trim transparent margins; no background-keying.
        sprite.save(out/f'{char}-{action}.png',optimize=True)
entries=[]
for char in characters:
    for action in actions:
        f=out/f'{char}-{action}.png'
        im=Image.open(f).convert('RGBA')
        entries.append({'character':char,'action':action,'file':f.name,'width':im.width,'height':im.height,'alpha':'RGBA'})
manifest={'name':'Vỉa Hè Ký character action sprites','version':1,'source':'../characters-v1.png','characters':characters,'actions':actions,'frames':entries,'alpha_note':'Each extracted PNG preserves the original RGBA alpha channel; no checkerboard/background removal was needed.'}
(out/'manifest.json').write_text(json.dumps(manifest,ensure_ascii=False,indent=2),encoding='utf-8')
print(f'Generated {len(entries)} sprites from {src.size}; transparent alpha preserved.')
