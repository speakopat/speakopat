from pathlib import Path
import xml.etree.ElementTree as ET, json, re, gzip, shutil, sys
root=Path(__file__).resolve().parents[1]
data=root/'www'/'dictionary-data'
ns={'t':'http://www.tei-c.org/ns/1.0'}
source=Path(sys.argv[1])
rows={}
def add(en,tr,source,pos=''):
 en=' '.join(en.lower().split()).strip()
 tr=' '.join(tr.split()).strip()
 if not en or not tr or len(en)>90 or len(tr)>500: return
 if not re.fullmatch(r"[a-z][a-z '\u2019-]*",en):return
 row={'translation':tr,'source':source}
 if pos:row['pos']=pos
 group=rows.setdefault(en,[])
 if not any(r['translation'].casefold()==tr.casefold() for r in group):group.append(row)
for f in sorted(data.glob('en-?.json')):
 for en,terms in json.loads(f.read_text(encoding='utf8')).items():
  if isinstance(terms,list):
   for tr in terms:
    if isinstance(tr,str):add(en,tr,'Yerel sözlük')
for f in sorted(data.glob('tr-?.json')):
 for _,entry in json.loads(f.read_text(encoding='utf8')).items():
  tr=entry.get('word','');meaning=entry.get('meaning','')
  first=meaning.split(';',1)[0]
  first=re.sub(r'^\s*(?:\([^)]*\)\s*)+','',first).strip(' .,')
  first=re.sub(r'^to\s+','',first,flags=re.I)
  if tr and re.fullmatch(r"[A-Za-z][A-Za-z '-]{0,55}",first) and len(first.split())<=4:
   add(first,tr,'Yerel sözlük',entry.get('pos',''))
tree=ET.parse(source)
for entry in tree.findall('.//t:entry',ns):
 orth=entry.find('./t:form/t:orth',ns)
 if orth is None or not orth.text:continue
 quotes=[' '.join(''.join(q.itertext()).split()) for q in entry.findall('.//t:cit[@type="trans"]/t:quote',ns)]
 if quotes:
  clean=[]
  for q in dict.fromkeys(quotes):
   if len(q)>160:q=q.split('. ',1)[0]
   if q and len(q)<=160:clean.append(q)
  if clean:add(orth.text,'; '.join(clean[:6])[:480].rstrip('; '),'FreeDict')
buckets={}
for en,values in rows.items():
 values.sort(key=lambda r:r['source']!='FreeDict')
 buckets.setdefault(en[0],{})[en]=values[:12]
for letter,values in buckets.items():
 (data/('en-tr-'+letter+'.json')).write_text(json.dumps(values,ensure_ascii=False,separators=(',',':')),encoding='utf8')
license_dir=root/'www'/'dictionary-licenses';license_dir.mkdir(exist_ok=True)
with source.open('rb') as i,(license_dir/'FreeDict-eng-tur.tei.gz').open('wb') as raw,gzip.GzipFile(filename='',mode='wb',fileobj=raw,mtime=0) as o:shutil.copyfileobj(i,o)
print('English-Turkish headwords:',len(rows))
