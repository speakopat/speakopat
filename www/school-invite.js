export function normalizeInvite(value){return String(value||'').toUpperCase().replace(/[\s\u200B-\u200D\uFEFF-]/g,'');}
export function inviteError(value){
 const c=normalizeInvite(value);
 if(!c)return 'Davet kodunu girin.';
 if(/^[A-Z0-9]{6,8}$/.test(c)&&c.length<12)return 'Bu eski sınıf kodu olabilir. Eski Sınıf kaydı ekranını kullanın veya öğretmeninizden School Tournament içindeki 12 haneli öğrenci kodunu isteyin.';
 if(!/^[A-F0-9]{12}$/.test(c))return 'Kod 12 karakter olmalı ve yalnızca 0–9, A–F içermeli. O harfi yerine sıfır kullanın.';
 return '';
}
export function inviteLink(base,token,role="student"){const u=new URL(base);u.searchParams.set('invite',normalizeInvite(token));u.searchParams.set('role',role);u.hash='account';return u.toString();}
