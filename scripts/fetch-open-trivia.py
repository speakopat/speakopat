"""Fetch multiple-choice Open Trivia DB questions, respecting its five-second rate limit.
The generated file is licensed CC BY-SA 4.0. Review questions before classroom use.
"""
import html,json,time,urllib.request,urllib.parse
from pathlib import Path
BASE='https://opentdb.com/api.php?'
OUT=Path(__file__).resolve().parents[1]/'www'/'trivia-open.js'
CATS={15:'Video games',11:'Films',14:'TV series',21:'Sports',10:'Literature',31:'Animation & anime'}
blocked=('porn','sex ','sexual','nude','naked','rape','suicide','kill','murder','blood','gore','fuck','shit','bitch','death','dead','die','war crime','drug','alcohol','beer','cigarette','tobacco','horror','violent','violence','weapon','gun','rifle','bomb','warfare','assassin','slaughter','cannabis','cocaine','heroin','cannibal','torture','suicid','suicidal','mutilat','prostitut','abuse')
def get(params):
 for attempt in range(5):
  try:
   with urllib.request.urlopen(BASE+urllib.parse.urlencode(params),timeout=25) as r: data=json.load(r)
   if data['response_code']==5:time.sleep(6);continue
   return data
  except Exception as e:
   print('Retry',str(e),flush=True);time.sleep(6)
 return {'response_code':-1,'results':[]}
def save(rows):
 OUT.write_text('/* Open Trivia DB, CC BY-SA 4.0. https://opentdb.com/ */\n(function(r){r.SPKOPEN='+json.dumps(rows,ensure_ascii=False)+';})(window);\n',encoding='utf-8')
def main():
 token=get({'amount':1}) if False else None
 with urllib.request.urlopen('https://opentdb.com/api_token.php?command=request',timeout=25) as r:token=json.load(r)['token']
 time.sleep(5.3)
 rows={};seen=set()
 for cat,name in CATS.items():
  rows[name]=[]
  for _ in range(14):
   d=get({'amount':50,'category':cat,'type':'multiple','token':token,'encode':'url3986'})
   if d['response_code']!=0:
    print(name,'response',d['response_code'],flush=True);break
   for x in d['results']:
    dec=lambda s:html.unescape(urllib.parse.unquote(s)).strip()
    q,a,wrong=dec(x['question']),dec(x['correct_answer']),[dec(v) for v in x['incorrect_answers']]
    key=q.casefold()
    if key in seen or len(set([a,*wrong]))!=4 or any(w in (' '.join([q,a,*wrong])).lower() for w in blocked):continue
    seen.add(key);rows[name].append([q,a,wrong])
    if len(rows[name])>=400:break
   save(rows)
   print(name,len(rows[name]),flush=True)
   if len(rows[name])>=400:break
   time.sleep(5.3)
  time.sleep(5.3)
 save(rows)
if __name__=='__main__':main()
