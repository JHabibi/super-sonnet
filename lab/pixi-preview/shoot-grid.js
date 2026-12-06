const {chromium}=require('playwright');const {spawn}=require('child_process');
(async()=>{
 const b=await chromium.launch({args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']});
 const p=await b.newPage({viewport:{width:1920,height:1080}});
 p.on('pageerror',e=>console.log('ERR',e.message));
 await p.goto('file://'+__dirname+'/grid.html');
 await p.evaluate(()=>window.setup(13));
 const out=process.argv[2]; const secs=Number(process.argv[3]||20);
 if(out.endsWith('.png')){await p.evaluate(t=>window.frame(t),secs);await p.screenshot({path:out});await b.close();return}
 const ff=spawn('ffmpeg',['-y','-v','error','-f','image2pipe','-framerate','30','-i','-','-c:v','libx264','-pix_fmt','yuv420p','-crf','17','-preset','medium','-movflags','+faststart',out],{stdio:['pipe','inherit','inherit']});
 const t0=Date.now();
 for(let i=0;i<secs*30;i++){await p.evaluate(t=>window.frame(t),i/30);ff.stdin.write(await p.screenshot({type:'png'}));if(i%150==0)console.log(i,(Date.now()-t0)/1000)}
 ff.stdin.end();await new Promise(r=>ff.on('close',r));await b.close();
})();
