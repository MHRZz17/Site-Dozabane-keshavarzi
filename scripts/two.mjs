import sharp from "sharp";
const files=["32427440","7230876"];
const comps=[];
for(let i=0;i<files.length;i++){
  const buf=await sharp(`assets-src/pexels/${files[i]}.jpeg`).resize(500,400,{fit:"cover"}).toBuffer();
  comps.push({input:buf,left:i*500,top:0});
}
await sharp({create:{width:1000,height:400,channels:3,background:"#111"}}).composite(comps).jpeg().toFile("C:/Users/Laptop/OpenBot/Shared/transfers/two.jpg");
