const fs=require('node:fs'),path=require('node:path');
process.chdir(__dirname);
const dest='public-build';
fs.mkdirSync(dest,{recursive:true});
for(const name of fs.readdirSync('site')){
  const src=path.join('site',name);
  if(!['app.js','index.html'].includes(name))fs.cpSync(src,path.join('v2/archive',name),{recursive:true});
  if(/\.(md|csv|pdf|svg)$/.test(name)||['leave-behind.html','brief.css','brief.js','fonts'].includes(name))
    fs.cpSync(src,path.join(dest,name),{recursive:true});
}
fs.cpSync('v2',dest,{recursive:true});
for(const file of ['archive/index.html','archive/data.js','library.js','board.pdf','family.pdf',...Array.from({length:13},(_,i)=>'listen/'+(i+1)+'.mp3')]){
  if(!fs.statSync(path.join(dest,file)).size)throw Error(file);
}
