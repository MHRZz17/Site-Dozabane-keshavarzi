import sharp from "sharp";
import fs from "node:fs";
const dir="assets-src/pexels";
const files=fs.readdirSync(dir).filter(f=>/\.(jpe?g|png)$/i.test(f)).sort();
const cols=6, cell=300, rows=Math.ceil(files.length/cols);
const comps=[];
for(let i=0;i<files.length;i++){
  const buf=await sharp(`${dir}/${files[i]}`).resize(cell,cell,{fit:"cover"}).toBuffer();
  comps.push({input:buf,left:(i%cols)*cell,top:Math.floor(i/cols)*cell});
}
await sharp({create:{width:cols*cell,height:rows*cell,channels:3,background:"#111"}}).composite(comps).jpeg({quality:78}).toFile("C:/Users/Laptop/OpenBot/Shared/transfers/contact-pexels.jpg");
console.log(files.join(" | "));
