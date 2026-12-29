'use strict';
// Begin critical requests before world scripts execute. Each file is fetched and parsed once.
async function assetResponse(file){
 const response=await fetch('assets/'+file);
 if(!response.ok)throw Error(file+' HTTP '+response.status);
 return response
}
const rigBuffers=new Map(),rigFetches=new Map(),imageSources=new Map();
const imageFiles=["facade.png","cloth.png","faces.png","bark_willow_02.jpg","pavement_02.jpg","asphalt_02.jpg","aerial_rocks_02.jpg","grass_path_2.jpg"];
const coreRigFiles=["man.glb","male.glb","maleFar.glb"];
const extraRigFiles=["woman-in-sweater.glb","businessman.glb"];
const rigFiles=[...coreRigFiles,...extraRigFiles];
const assetAniso=matchMedia('(pointer:coarse)').matches?2:8;
function fetchRigBuffer(name){
 if(rigBuffers.has(name))return Promise.resolve(rigBuffers.get(name));
 if(!rigFetches.has(name)){
  rigFetches.set(name,assetResponse(name+'.glb').then(r=>r.arrayBuffer()).then(buf=>{
   rigBuffers.set(name,buf);return buf
  }))
 }
 return rigFetches.get(name)
}
const downloads=Promise.all([
 ...rigFiles.map(file=>fetchRigBuffer(file.slice(0,-4))),
 ...imageFiles.map(async file=>{
  const source={image:null,textures:[]};
  imageSources.set(file.split('.')[0],source);
  const blob=await (await assetResponse(file)).blob();
  source.image=await createImageBitmap(blob,{imageOrientation:'flipY',premultiplyAlpha:'none',colorSpaceConversion:'none'});
  for(const t of source.textures){t.image=source.image;t.needsUpdate=true}
  source.textures.length=0
 })
]).catch(error=>error);
function assetTexture(name){
 const source=imageSources.get(name),t=new THREE.Texture();
 t.flipY=false;t.colorSpace=THREE.SRGBColorSpace;t.anisotropy=assetAniso;
 if(source.image){t.image=source.image;t.needsUpdate=true}
 else source.textures.push(t);
 return t
}
