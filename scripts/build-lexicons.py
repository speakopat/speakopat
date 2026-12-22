"""Build lookup shards from WordNet 3.0, MultiWordNet and the local Adam index.
Usage: python scripts/build-lexicons.py WORDNET_ZIP OMW_ZIP
"""
import sys,json,re,zipfile,collections,unicodedata
from pathlib import Path
root=Path(__file__).resolve().parents[1]
out=root/'www'/'dictionary-data'
def norm(s):
 return unicodedata.normalize('NFC',s.lower()).replace('i\u0307','i').replace('ı','i').strip()
def save(mode,entries):
 buckets=collections.defaultdict(dict)
 for word,rows in entries.items():
  k=norm(word)
  if not k or not rows: continue
  first=k[0] if 'a'<=k[0]<='z' else '_'
  buckets[first][k]=rows[:12]
 for k,v in buckets.items():
  (out/(mode+'-'+k+'.json')).write_text(json.dumps(v,ensure_ascii=False,separators=(',',':')),encoding='utf8')
 print(mode,len(entries),flush=True)
wn={}; ita=collections.defaultdict(list)
with zipfile.ZipFile(sys.argv[1]) as z:
 for pos in ['noun','verb','adj','adv']:
  for line in z.read('wordnet/data.'+pos).decode('utf8').splitlines():
   if not re.match(r'^\d{8} ',line) or '|' not in line:continue
   head,gloss=line.split('|',1); parts=head.split()
   try:
    offset,_,typ,number=parts[:4]; count=int(number,16)
    words=[parts[4+i*2].replace('_',' ') for i in range(count)]
   except (ValueError,IndexError):continue
   wn[offset+'-'+('a' if typ=='s' else typ)]=(words,gloss.strip().split('; "')[0],typ)
with zipfile.ZipFile(sys.argv[2]) as z:
 for line in z.read('omw-1.4/ita/wn-data-ita.tab').decode('utf8').splitlines():
  parts=line.split('\t')
  if len(parts)==3 and parts[1]=='ita:lemma':ita[parts[0]].append(parts[2].replace('_',' '))
adam={}
for f in out.glob('en-*.json'):
 for word,terms in json.loads(f.read_text(encoding='utf8')).items():adam[norm(word)]=terms
en_en=collections.defaultdict(list); en_it=collections.defaultdict(list); it_en=collections.defaultdict(list)
it_tr=collections.defaultdict(list); tr_it=collections.defaultdict(list)
for sid,(english,definition,pos) in wn.items():
 italian=ita.get(sid,[])
 for e in english:
  if len(en_en[norm(e)])<12:en_en[norm(e)].append({'translation':definition,'pos':pos,'source':'WordNet'})
  if italian:en_it[norm(e)].append({'translation':', '.join(italian[:6]),'pos':pos,'source':'MultiWordNet','sense':definition})
 for it in italian:
  it_en[norm(it)].append({'translation':', '.join(english[:6]),'pos':pos,'source':'MultiWordNet','sense':definition})
  tur=list(dict.fromkeys(t for e in english for t in adam.get(norm(e),[])))[:6]
  if tur:
   it_tr[norm(it)].append({'translation':', '.join(tur),'pos':pos,'source':'English pivot','sense':', '.join(english[:4])})
   for t in tur:tr_it[norm(t)].append({'translation':', '.join(italian[:6]),'pos':pos,'source':'English pivot','sense':', '.join(english[:4])})
for mode,data in [('en-en',en_en),('en-it',en_it),('it-en',it_en),('it-tr',it_tr),('tr-it',tr_it)]:save(mode,data)
licenses=root/'www'/'dictionary-licenses';licenses.mkdir(exist_ok=True)
with zipfile.ZipFile(sys.argv[1]) as z:(licenses/'WordNet-LICENSE.txt').write_bytes(z.read('wordnet/LICENSE'))
with zipfile.ZipFile(sys.argv[2]) as z:(licenses/'MultiWordNet-LICENSE.txt').write_bytes(z.read('omw-1.4/ita/LICENSE'))
