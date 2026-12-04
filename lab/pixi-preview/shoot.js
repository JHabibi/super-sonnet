const {chromium}=require('playwright');
const SCHED=[[0,'low'],[4,'medium'],[9,'high'],[14,'xhigh'],[19.5,'max'],[27,'low']];
const SOLO=[[0,'low'],[2,'medium'],[5.5,'high'],[9,'xhigh'],[12.5,'max'],[18,'max']];
const KIO=[[0,'low'],[1.5,'max'],[5,'ultra'],[17,'low']];
const lvAt=(s,t)=>{let l=s[0][1];for(const [a,b] of s) if(t>=a) l=b;return l};
(async()=>{
 const b=await chromium.launch({args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']});
 const p=await b.newPage({viewport:{width:1920,height:1080}});
 p.on('console',m=>{if(!/GL Driver/.test(m.text()))console.log('page:',m.text())});p.on('pageerror',e=>console.log('ERR',e.message));
 await p.goto('file://'+__dirname+'/index.html');
 await p.evaluate(()=>window.setup(34,36));
 const mode=process.argv[2];
 if(mode==='stills'){
  const times=process.argv.slice(3).map(Number); const fps=30; let f=0;
  const end=Math.max(...times);
  for(let t=0;t<=end+1e-6;t+=1/fps){
    await p.evaluate(([t,l])=>window.frame(t,l,'side'),[t,lvAt(SCHED,t)]);
    if(times.some(x=>Math.abs(x-t)<0.5/fps)) {await p.screenshot({path:`still_${t.toFixed(1)}.png`});}
  }
 } else if(mode==='solostills'){
  const times=process.argv.slice(3).map(Number); const end=Math.max(...times);
  for(let t=0;t<=end+1e-6;t+=1/30){
    await p.evaluate(([t,l])=>window.frame(t,l,'solo'),[t,lvAt(SOLO,t)]);
    if(times.some(x=>Math.abs(x-t)<0.5/30)) await p.screenshot({path:`solo_${t.toFixed(1)}.png`});
  }
 } else if(mode==='kiostills'){
  const times=process.argv.slice(3).map(Number); const end=Math.max(...times);
  for(let t=0;t<=end+1e-6;t+=1/30){
    await p.evaluate(([t,l])=>window.frame(t,l,'kio'),[t,lvAt(KIO,t)]);
    if(times.some(x=>Math.abs(x-t)<0.5/30)) await p.screenshot({path:`kio_${t.toFixed(2)}.png`});
  }
 } else if(mode==='kiosidevideo'){
  const {spawn}=require('child_process');
  const ff=spawn('ffmpeg',['-y','-v','error','-f','image2pipe','-framerate','30','-i','-','-c:v','libx264','-pix_fmt','yuv420p','-crf','17','-preset','medium','-movflags','+faststart',process.argv[3]],{stdio:['pipe','inherit','inherit']});
  for(let i=0;i<19.5*30;i++){const t=i/30;await p.evaluate(([t,l])=>window.frame(t,l,'side'),[t,lvAt(KIO,t)]);ff.stdin.write(await p.screenshot({type:'png'}));}
  ff.stdin.end(); await new Promise(r=>ff.on('close',r));
 } else if(mode==='kiovideo'){
  const {spawn}=require('child_process');
  const ff=spawn('ffmpeg',['-y','-v','error','-f','image2pipe','-framerate','30','-i','-','-c:v','libx264','-pix_fmt','yuv420p','-crf','17','-preset','medium','-movflags','+faststart',process.argv[3]],{stdio:['pipe','inherit','inherit']});
  for(let i=0;i<19.5*30;i++){const t=i/30;await p.evaluate(([t,l])=>window.frame(t,l,'kio'),[t,lvAt(KIO,t)]);ff.stdin.write(await p.screenshot({type:'png'}));}
  ff.stdin.end(); await new Promise(r=>ff.on('close',r));
 } else {
  const {spawn}=require('child_process');
  const ff=spawn('ffmpeg',['-y','-v','error','-f','image2pipe','-framerate','30','-i','-','-c:v','libx264','-pix_fmt','yuv420p','-crf','17','-preset','medium','-movflags','+faststart',process.argv[3]],{stdio:['pipe','inherit','inherit']});
  const total1=30*30, total2=19*30; const t0=Date.now();
  for(let i=0;i<total1;i++){const t=i/30;await p.evaluate(([t,l])=>window.frame(t,l,'side'),[t,lvAt(SCHED,t)]);ff.stdin.write(await p.screenshot({type:'png'})); if(i%150==0)console.log('side',i,(Date.now()-t0)/1000)}
  for(let i=0;i<total2;i++){const t=i/30;await p.evaluate(([t,l])=>window.frame(t,l,'solo'),[t,lvAt(SOLO,t)]);ff.stdin.write(await p.screenshot({type:'png'})); if(i%150==0)console.log('solo',i,(Date.now()-t0)/1000)}
  ff.stdin.end(); await new Promise(r=>ff.on('close',r));
 }
 await b.close();
})();
