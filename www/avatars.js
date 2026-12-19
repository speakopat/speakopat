(function(root,factory){const a=factory();if(typeof module==='object'&&module.exports)module.exports=a;if(root)root.SPKAVATAR=a;})(typeof window!=='undefined'?window:null,function(){
 'use strict';
 const presets={fox:'🦊',owl:'🦉',cat:'🐱',panda:'🐼',lion:'🦁',rocket:'🚀',robot:'🤖',star:'⭐',frog:'🐸',turtle:'🐢',unicorn:'🦄',penguin:'🐧'};
 const valid=s=>typeof s==='string'&&(s===''||s.startsWith('preset:')&&Object.hasOwn(presets,s.slice(7))||
  s.length<=50000&&/^data:image\/jpeg;base64,[A-Za-z0-9+/]+={0,2}$/.test(s));
 const escape=s=>String(s||'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'})[c]);
 function html(value,name,size=32){
  const n=Math.max(20,Math.min(96,+size||32)),style='width:'+n+'px;height:'+n+'px;border-radius:50%;object-fit:cover;display:inline-flex;align-items:center;justify-content:center;vertical-align:middle;background:#dce4ff;color:#27345d;font-size:'+Math.round(n*.55)+'px;flex-shrink:0';
  if(valid(value)&&value.startsWith('data:'))return '<img alt="" style="'+style+'" src="'+escape(value)+'">';
  const icon=valid(value)&&value.startsWith('preset:')?presets[value.slice(7)]:String(name||'?').trim().slice(0,1).toUpperCase();
  return '<span aria-hidden="true" style="'+style+'">'+escape(icon)+'</span>';
 }
 async function resize(file){
  if(!file||!['image/jpeg','image/png','image/webp'].includes(file.type)||file.size>5*1024*1024)throw Error('Choose a JPG, PNG or WebP image under 5 MB.');
  const url=URL.createObjectURL(file);
  try{
   const img=new Image();img.src=url;await img.decode();
   const canvas=document.createElement('canvas');canvas.width=96;canvas.height=96;
   const ctx=canvas.getContext('2d'),side=Math.min(img.width,img.height);
   ctx.fillStyle='#fff';ctx.fillRect(0,0,96,96);ctx.drawImage(img,(img.width-side)/2,(img.height-side)/2,side,side,0,0,96,96);
   const data=canvas.toDataURL('image/jpeg',.72);if(!valid(data))throw Error('Image is too large.');return data;
  }finally{URL.revokeObjectURL(url);}
 }
 return {presets,valid,html,resize};
});
