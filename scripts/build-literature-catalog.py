"""Build a CC0 metadata catalogue from Wikidata, using Wikipedia category membership.
No article prose is copied. Results include item identifiers for attribution.
"""
import json,urllib.request,urllib.parse,time,concurrent.futures,sys
from pathlib import Path
root=Path(__file__).resolve().parents[1];cache=Path(__import__('tempfile').gettempdir())/'spk-literature-cache';cache.mkdir(exist_ok=True)
spec={
'turkish-literature':['Turkish_literature','Turkish_novelists','Turkish_poets','Turkish_novels','Turkish_poetry'],
'english-literature':['English_literature','English_novelists','English_poets','English_novels','English_poetry'],
'epics':['Epic_poems','National_epics','Epic_literature','Heroic_epics'],
'mythology':['Greek_mythological_figures','Norse_mythology','Egyptian_gods','Turkic_mythology','Mythological_creatures'],
'novels':['Turkish_novels','English_novels','French_novels','Russian_novels','Italian_novels','American_novels'],
'poetry':['Poems','English_poems','Turkish_poetry','Poetic_forms','Poets'],
'symbolism':['Religious_symbols','Alchemical_symbols','Heraldic_symbols','Chinese_symbols','Astrological_symbols','Animal_symbolism','Symbols'],
'literary-terms':['Literary_theory','Literary_criticism','Figures_of_speech','Narratology','Poetic_forms','Literary_genres','Rhetoric'],
'turkish-drama':['Turkish_theatre','Turkish_playwrights','Turkish_plays','Theatre_in_Turkey'],
'english-drama':['English_theatre','British_playwrights','English_plays','British_theatre','English_dramatists_and_playwrights'],
'comparative-drama':['English_plays','Turkish_plays','British_playwrights','Turkish_playwrights']}
def get(url,params):
 u=url+'?'+urllib.parse.urlencode(params)
 f=cache/(__import__('hashlib').sha256(u.encode()).hexdigest()+'.json')
 if f.exists():return json.loads(f.read_text(encoding='utf8'))
 for i in range(5):
  try:
   req=urllib.request.Request(u,headers={'User-Agent':'SpeakopatLearningCatalog/1.0 (https://speakopat.com/; educational catalog)'})
   with urllib.request.urlopen(req,timeout=25) as r:d=json.load(r)
   if 'error' in d:raise ValueError(str(d['error']))
   f.write_text(json.dumps(d,ensure_ascii=False),encoding='utf8');return d
  except Exception as e:
   if i==4:raise
   time.sleep(min(16,2**i))
def members(cat):
 params={'action':'query','generator':'categorymembers','gcmtitle':'Category:'+cat,'gcmnamespace':0,'gcmlimit':500,'prop':'pageprops','ppprop':'wikibase_item','format':'json'}
 data=get('https://en.wikipedia.org/w/api.php',params)
 return [(p['pageprops']['wikibase_item'],p['title']) for p in data.get('query',{}).get('pages',{}).values() if p.get('pageprops',{}).get('wikibase_item')]
cats=sorted(set(c for v in spec.values() for c in v))
def safe(c):
 try:return c,members(c)
 except Exception as e:print('category failed',ascii(c),ascii(str(e)),flush=True);return c,[]
with concurrent.futures.ThreadPoolExecutor(max_workers=3) as ex:groups=dict(ex.map(safe,cats))
ids=list(dict.fromkeys(q for group in groups.values() for q,_ in group))
def entities(batch):
 return get('https://www.wikidata.org/w/api.php',{'action':'wbgetentities','ids':'|'.join(batch),'props':'labels|descriptions|claims','languages':'en|tr','format':'json'})['entities']
with concurrent.futures.ThreadPoolExecutor(max_workers=3) as ex:
 entities_all={}
 for d in ex.map(entities,[ids[i:i+40] for i in range(0,len(ids),40)]):entities_all.update(d)
def label(e,lang='en'):
 l=e.get('labels',{});return l.get(lang,l.get('en',{})).get('value','')
def desc(e,lang='en'):
 d=e.get('descriptions',{});return d.get(lang,d.get('en',{})).get('value','')
def claim(e,p):
 for c in e.get('claims',{}).get(p,[]):
  v=c.get('mainsnak',{}).get('datavalue',{}).get('value')
  if isinstance(v,dict):
   if 'id' in v:return v['id']
   if 'time' in v:return v['time'][1:5]
  if isinstance(v,str):return v
 return ''
refs=list(dict.fromkeys(v for e in entities_all.values() for p in ['P50','P136','P495','P135','P170'] if (v:=claim(e,p)).startswith('Q') and v not in entities_all))
with concurrent.futures.ThreadPoolExecutor(max_workers=3) as ex:
 for d in ex.map(entities,[refs[i:i+40] for i in range(0,len(refs),40)]):entities_all.update(d)
def resolve(v):return label(entities_all.get(v,{})) if v.startswith('Q') else v
out=root/'www'/'literature-catalog';out.mkdir(exist_ok=True)
for key,cs in spec.items():
 rows=[];seen=set()
 # Interleave categories so one large category cannot crowd out the others.
 for n in range(max((len(groups[c]) for c in cs),default=0)):
  for c in cs:
   if n>=len(groups[c]):continue
   q,title=groups[c][n];e=entities_all.get(q,{})
   if q in seen:continue
   d=desc(e,'tr' if key.startswith('turkish') else 'en')
   t=label(e,'tr' if key.startswith('turkish') else 'en') or title
   if not d or any(s in d.lower() for s in ['wikimedia','disambiguation','list of','category of','village in','municipality in']):continue
   seen.add(q)
   rows.append({'id':q,'title':t,'description':d,'author':resolve(claim(e,'P50') or claim(e,'P170')),'year':claim(e,'P577') or claim(e,'P571'),'genre':resolve(claim(e,'P136')),'movement':resolve(claim(e,'P135')),'category':c})
   if len(rows)>=300:break
  if len(rows)>=300:break
 (out/(key+'.json')).write_text(json.dumps(rows,ensure_ascii=False,separators=(',',':')),encoding='utf8')
 print(key,len(rows),flush=True)
