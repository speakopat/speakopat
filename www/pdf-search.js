// PDF içinde arama: saf metin işleri. Ekrana ve veritabanına dokunmaz (kullanan: teacher-resources.js).
const memo=[new Map(),new Map()];
// Her harf tek harfe iner, uzunluk değişmez: konumlar kayıt metniyle aynı kalır. sade: ç=c, ğ=g gibi; ı, i, I, İ her zaman aynıdır.
export function fold(s,sade=true){const m=memo[+sade];let o='';for(let k=0;k<s.length;k++){const c=s[k];let r=m.get(c);if(r===undefined){
  r='ıİIi'.includes(c)?'i':'’‘ʼ`´'.includes(c)?"'":'“”„'.includes(c)?'"':'‐‑–—'.includes(c)?'-':(sade?c.normalize('NFD')[0]:c).toLowerCase()[0]||c;m.set(c,r);}o+=r;}return o;}
export const clean=s=>s.normalize('NFKC').replace(/[\u00ad\u200b-\u200d\ufeff]/g,'').replace(/[\s\u0000-\u001f]+/g,' ');
/** pdf.js yazı parçalarından sayfa metni; map: metindeki yer → parça (vurgu için). Satır sonunda bölünen kelime birleşir. */
export function pageText(items){let t='';const map=[];items.forEach((it,i)=>{if(typeof it.str!=='string')return;const s=clean(it.str),skip=s[0]===' '&&(!t||t.endsWith(' '))?1:0;
  if(s.length>skip){map.push({i,at:t.length,skip,n:s.length-skip,s});t+=s.slice(skip);}
  if(it.hasEOL&&t&&!t.endsWith(' ')){const l=map[map.length-1];if(/\p{L}-$/u.test(t)&&l.n>1){t=t.slice(0,-1);l.n--;}else t+=' ';}});return{t,map};}
export const query=q=>clean(String(q||'')).trim().slice(0,80);
/** Bir sayfadaki bütün yerler. Sorguda ç, ğ, ö, ş, ü varsa birebir, yoksa Türkçe harf ayırmadan arar. */
export function find(t,q,whole=false){q=query(q);if(!q)return[];const sade=!/[^\x00-\x7fıİ’‘“”–—]/.test(q),a=fold(t,sade),b=fold(q,sade),L=/[\p{L}\p{N}]/u,out=[];
  for(let k=a.indexOf(b);k>=0;k=a.indexOf(b,k+b.length))if(!whole||!(k&&L.test(t[k-1]))&&!(k+b.length<t.length&&L.test(t[k+b.length])))out.push(k);return out;}
export function snippet(t,at,n,pay=42){let a=Math.max(0,at-pay),b=Math.min(t.length,at+n+pay);if(a){const k=t.indexOf(' ',a);if(k>=0&&k<at)a=k+1;}if(b<t.length){const k=t.lastIndexOf(' ',b);if(k>at+n)b=k;}
  return[(a?'… ':'')+t.slice(a,at),t.slice(at,at+n),t.slice(at+n,b)+(b<t.length?' …':'')];}
/** Eşleşmenin parçaları: hangi yazı parçasının kaçıncı harfleri */
export const spans=(map,at,n)=>map.filter(m=>m.at<at+n&&m.at+m.n>at).map(m=>({i:m.i,s:m.s,a:Math.max(at,m.at)-m.at+m.skip,b:Math.min(at+n,m.at+m.n)-m.at+m.skip}));
