const {chromium}=require('/Users/hehe/.npm/_npx/9833c18b2d85bc59/node_modules/playwright');
const path=require('path');
(async()=>{
 const b=await chromium.launch({headless:true,executablePath:'/Applications/Google Chrome.app/Contents/MacOS/Google Chrome'});
 try{
  const p=await b.newPage({viewport:{width:1280,height:1050}});const errors=[];p.on('pageerror',e=>errors.push(e.message));
  await p.goto('http://localhost:5174/'+encodeURIComponent('小小万物-交互原型.html')+'?audio=1');
  console.log('Loaded',await p.evaluate(()=>({pages:screens.size,mode:mediaMode,captionHidden:id('R0L0j').classList.contains('demo-hidden')})));
  await p.evaluate(()=>go(9));await p.screenshot({path:path.join(__dirname,'audio-desktop.png')});
  await p.setViewportSize({width:390,height:900});await p.evaluate(()=>go(33));await p.screenshot({path:path.join(__dirname,'audio-rest-mobile.png')});
  const checks=await p.evaluate(()=>{
   const r=[];const check=(name,ok)=>r.push({name,ok});
   // Stub only speech engine transport; exercise production event handlers and routing.
   window.__spoken=[];window.__paused=false;
   speechSynthesis.speak=u=>{window.__spoken.push(u);u.onstart?.()};speechSynthesis.cancel=()=>{};speechSynthesis.pause=()=>window.__paused=true;speechSynthesis.resume=()=>window.__paused=false;
   reset();go(9);check('Default audio',mediaMode==='audio'&&!id('I2rLF').classList.contains('demo-hidden'));
   id('duhvQ').click();check('Caption toggle',!id('R0L0j').classList.contains('demo-hidden'));id('duhvQ').click();
   document.getElementById('audio-toggle').click();check('Speech begins',audioStatus==='playing'&&window.__spoken.length===1);
   document.getElementById('audio-toggle').click();check('Speech pauses',audioStatus==='paused'&&window.__paused);
   document.getElementById('audio-toggle').click();check('Speech resumes',audioStatus==='playing'&&!window.__paused);
   id('H8tIh').click();check('Screen rest retains audio',current===33&&audioStatus==='playing');id('uH9E6').click();check('Return retains audio',current===9&&audioStatus==='playing');
   window.__spoken.at(-1).onend();window.__spoken.at(-1).onend();window.__spoken.at(-1).onend();check('Episode ends without autoplay',audioStatus==='ended'&&current===9&&state.done.includes(1)&&window.__spoken.length===3);
   id('gslxa').click();document.getElementById('modal-confirm').click();check('Video requires parent gate',current===27&&mediaMode==='audio');for(const d of '1234')outer(27,'数字'+d)[0].click();check('Video opt-in',current===9&&mediaMode==='video'&&!document.getElementById('video-sample').classList.contains('demo-hidden'));
   id('Q31b2').click();check('Back to audio',mediaMode==='audio');demoPlay.click();check('Listen complete route',current===10);outer(10,'去玩一玩')[0].click();
   for(let i=0;i<3;i++){id('r0UBNg').click();check('Oral answer without screen selection '+i,current===12);outer(12,'下一题 · 认识苍耳')[0].click()}
   check('Oral quiz complete',current===13&&state.done.includes(2));outer(13,'材料齐了，开始实验')[0].click();for(let i=0;i<3;i++)outer(14,'放好啦，下一步')[0].click();outer(15,'保存这次观察')[0].click();check('Whole learning loop',current===16&&state.done.length===3);
   go(3);outer(3,'9日')[0].click();outer(3,'调整这一天')[0].click();outer(19,'预览并确认调整')[0].click();outer(20,'确认保存 · 更新学习计划')[0].click();check('Schedule regression',current===3&&state.restDates.includes(9));
   const overflow=[];for(let n=1;n<=33;n++){go(n);if(document.getElementById('phone').scrollWidth>document.getElementById('phone').clientWidth+2)overflow.push(n)}check('All screen widths',overflow.length===0);reset();return r;
  });console.log(JSON.stringify({checks,errors},null,2));
  await p.goto('file://'+path.resolve(__dirname,'../小小万物-交互原型.html'));console.log('Offline file',await p.evaluate(()=>({pages:screens.size,mode:mediaMode,scriptReady:typeof audioToggle})));
  if(errors.length||checks.some(c=>!c.ok))process.exitCode=1;
 }finally{await b.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
