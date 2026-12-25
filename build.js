'use strict';
// 只複製網站需要的頁面、程式和資產。靜態託管可直接發佈 dist。
const fs = require('node:fs');
const path = require('node:path');

const pages = ['index', 'story', 'about', 'products', 'shop', 'play', 'learn', 'contact'].map(name => name + '.html');
const folders = ['css', 'js', 'assets'];
const publicFiles = [];
function collect(folder) {
  for (const item of fs.readdirSync(path.join(__dirname,folder),{withFileTypes:true})) {
    if (item.name.startsWith('.')) continue;
    const file = folder+'/'+item.name;
    if (item.isDirectory()) collect(file);
    else if (item.isFile()) publicFiles.push(file);
  }
}
folders.forEach(collect);
const files = new Set([...pages,...publicFiles]);
module.exports = files;

if (require.main === module) {
  for (const file of files) {
    const dest = path.join(__dirname, 'dist', file);
    fs.mkdirSync(path.dirname(dest),{recursive:true});
    fs.copyFileSync(path.join(__dirname,file),dest);
  }
  console.log('已準備靜態網站，共 '+files.size+' 個檔案。');
}
