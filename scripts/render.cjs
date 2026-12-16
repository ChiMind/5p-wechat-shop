const fs=require('node:fs'), path=require('node:path'), {pathToFileURL}=require('node:url');
const {chromium}=require('playwright'), sharp=require('sharp');
const formats={cover:['商品主图',375,375,3.2],mentor:['导师方卡',750,750,2],outline:['课程大纲',750,1000,2],detail:['商品详情',750,1200,2]};
async function launch(){
 let error;
 for(const opts of process.env.CHROME_PATH?[{executablePath:process.env.CHROME_PATH}]:[{channel:'chrome'},{channel:'msedge'},{}]){
  try{return await chromium.launch({headless:true,...opts})}catch(e){error=e}
 }
 throw error
}
async function main(){
 const [src,dst,selection]=process.argv.slice(2);
 const list=selection?selection.split(','):Object.keys(formats);
 if(!src||!dst||list.some(k=>!Object.hasOwn(formats,k))) throw Error('node scripts/render.cjs <课程目录> <新输出目录> [cover,mentor,outline,detail]');
 if(fs.existsSync(dst)) throw Error('输出目录已存在，请换新目录');
 const browser=await launch();
 try{
 fs.mkdirSync(dst);

 const offline={offline:true,viewport:{width:750,height:750}};
 const probe=await browser.newPage(offline);
 const url=key=>pathToFileURL(path.resolve(src,formats[key][0]+'.html')).href;
 await probe.goto(url('outline'));
 const {count,rows,c}=await probe.evaluate(()=>({count:shop.teachers.length,rows:shop.rows.length,c:shop.c}));
 await probe.close();
 if(!Number.isInteger(c)||c<1||c>8||!rows)throw Error('检查色号与课程大纲');
 for(const key of new Set(list)){
  const [name,width,height,deviceScaleFactor]=formats[key];
  const n=key==='mentor'?(count>4?1:count):key==='outline'?Math.ceil(rows/16):1;
  if(!n)console.log('无导师，跳过导师方卡');
  for(let i=0;i<n;i++){
   const page=await browser.newPage({offline:true,viewport:{width,height},deviceScaleFactor});
   const errors=[];
   page.on('pageerror',e=>errors.push(e.message));
   page.on('requestfailed',r=>errors.push(r.url().slice(0,160)));
   await page.goto(url(key)+'?i='+i+'&page='+i);
   await page.waitForFunction(()=>/^(done|H=[0-9]+)$/.test(document.title),null,{timeout:14000});
   await page.evaluate(async()=>{await document.fonts.ready;await Promise.all([...document.images].map(x=>x.decode()))});
   if(errors.length)throw Error(errors.join(' '));
   const h=await page.evaluate(()=>Math.ceil(document.querySelector('#sheet,main,.card').getBoundingClientRect().height));
   if(key==='outline'||key==='detail')await page.setViewportSize({width,height:h});
   const issue=await page.evaluate(()=>{
    const box=q=>document.querySelector(q)?.getBoundingClientRect();
    if(box('.tx')?.bottom>box('.foot')?.top-5)return '导师文字过长';
    if(box('h1')?.right>innerWidth||box('h1')?.bottom>box('aside')?.top)return '标题过长';
   });
   if(issue)throw Error(issue);
   const output=path.join(dst,name+(n>1?'-'+(i+1):''));
   const png=await page.screenshot({path:output+'.png'});
   const meta=await sharp(png).jpeg({quality:95,chromaSubsampling:'4:4:4'}).toFile(output+'.jpg');
   console.log(output,meta.width,meta.height);
   if(key==='cover')await sharp(png).resize(200).png().toFile(path.join(dst,'主图缩略检查.png'));
   await page.close();
  }
 }
 }finally{await browser.close()}
}
main().catch(e=>{console.error(e.message);process.exitCode=1});
