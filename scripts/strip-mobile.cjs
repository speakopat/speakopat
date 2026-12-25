// Web'den indirilen APK, mağaza uygulamalarının içine paketlenmesin.
const fs=require('node:fs'),path=require('node:path');
const root=path.resolve(__dirname,'..');
for(const d of ['android/app/src/main/assets/public','ios/App/App/public'])fs.rmSync(path.join(root,d,'doga-run/Orman-10.5-Run.apk'),{force:true});
