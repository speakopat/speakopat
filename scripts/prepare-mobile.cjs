const fs=require('node:fs'),path=require('node:path');
const root=path.resolve(__dirname,'..'),src=path.join(root,'node_modules/@capacitor/core'),dest=path.join(root,'www/vendor');
fs.mkdirSync(dest,{recursive:true});
const core=fs.readFileSync(path.join(src,'dist/index.js'),'utf8').replace('//# sourceMappingURL=index.js.map','').trimEnd()+'\n';
fs.writeFileSync(path.join(dest,'capacitor-core.js'),core);
fs.copyFileSync(path.join(src,'LICENSE'),path.join(dest,'CAPACITOR-LICENSE'));
