"""Build the additional CC BY-SA 4.0 OpenTriviaQA question bank."""
import urllib.request,json,re,html,random
from pathlib import Path
ROOT=Path(__file__).resolve().parents[1]
BASE='https://raw.githubusercontent.com/uberspot/OpenTriviaQA/master/categories/'
BLOCK=re.compile(r'\b(sex|sexual|porn|rape|nude|naked|suicid\w*|murder\w*|kill\w*|gore|blood|death|dead|died|drug\w*|alcohol|beer|wine|cigarette|tobacco|horror|violen\w*|weapon\w*|gun\w*|rifle\w*|bomb\w*|war\w*|assassin\w*|slaughter\w*|cannibal\w*|tortur\w*|prostitut\w*|abuse|fuck\w*|shit\w*|bitch\w*|idiot\w*|rape|stupid)\b',re.I)
def load(name):
 with urllib.request.urlopen(BASE+name,timeout=45) as r:s=r.read().decode('utf-8-sig',errors='replace')
 out=[]
 for chunk in re.split(r'(?m)^#Q\s*',s)[1:]:
  lines=[html.unescape(l.strip()) for l in chunk.splitlines() if l.strip()]
  if not lines:continue
  q=lines[0];correct=next((l[1:].strip() for l in lines[1:] if l.startswith('^')),'')
  choices=[l[2:].strip() for l in lines[1:] if re.match(r'^[A-Z]\s',l)]
  wrong=list(dict.fromkeys(x for x in choices if x.casefold()!=correct.casefold()))
  if not q.endswith('?') or not correct or len(wrong)<3 or len(q)>240 or BLOCK.search(' '.join([q,correct,*wrong])):continue
  out.append([q,correct,wrong[:3],'OpenTriviaQA'])
 random.Random(426).shuffle(out)
 print(name,len(out),flush=True);return out
def main():
 out={}
 for filename,label in [('movies','Films'),('television','TV series'),('sports','Sports'),('literature','Literature'),('video-games','Video games'),('for-kids','Teen trivia')]:
  rows=load(filename);out[label]=rows[:650]
  if filename=='sports':
   out['Football']=[r for r in rows if re.search(r'\b(football|soccer|fifa|uefa|premier league|champions league|la liga|serie a|bundesliga|world cup|messi|ronaldo|pele|maradona|brazil|argentina|arsenal|chelsea|liverpool|manchester united|real madrid|barcelona|juventus|ac milan|bayern munich|inter milan|world cup)\b',r[0],re.I) and not re.search(r'american football|super bowl|nfl',r[0],re.I)][:650]
 for name in ['general','world','people','celebrities','newest']:
  for r in load(name):
   if re.search(r'\b(soccer|fifa|uefa|premier league|champions league|la liga|serie a|bundesliga|messi|maradona|arsenal|chelsea|liverpool|manchester united|real madrid|barcelona|juventus|ac milan|bayern munich|inter milan)\b',r[0],re.I):out['Football'].append(r)
 out['Football']=list({r[0].casefold():r for r in out['Football']}.values())[:650]
 (ROOT/'www/trivia-extra-open.js').write_text('/* OpenTriviaQA by uberspot, CC BY-SA 4.0. https://github.com/uberspot/OpenTriviaQA */\n(function(r){r.SPKOPENQA='+json.dumps(out,ensure_ascii=False)+';})(window);\n',encoding='utf-8')
if __name__=='__main__':main()
