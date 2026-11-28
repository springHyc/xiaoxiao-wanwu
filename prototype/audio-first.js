// Audio-first prototype enhancement. Browser TTS is a demonstration, not a media backend.
const audioPrefsKey='xiaoxiaowanwu-audio-prefs-v1';
let audioPrefs={captions:false,rate:1,part:0};
try{audioPrefs={...audioPrefs,...JSON.parse(localStorage.getItem(audioPrefsKey)||'{}')}}catch{}
let mediaMode='audio',audioStatus='idle',pendingVideo=false,speechGeneration=0,activeSpeech=null;
const storyParts=[
 '小朋友，你好。今天我们来听一颗种子的旅行。你可以把手机放在一旁，用耳朵听，用脑袋想象。一颗蒲公英的种子，小小的，轻轻的，身上带着像小伞一样的绒毛。风吹过来，它就离开了原来的地方。想一想，如果你是一颗种子，你想去哪里呢？',
 '并不是每一颗种子都请风帮忙。苍耳的果实带着小钩子。小动物经过时，它们会挂在动物的毛上，跟着去往新的地方。风和动物，都是植物传播种子的帮手。现在，不用看屏幕，把你想象中的种子旅行，说给身边的人听一听。',
 '种子到了新地方，还需要合适的条件才能发芽。比如绿豆，需要适量的水、空气和适宜的温度。我们可以把几颗绿豆放在湿润的纸巾上，但不要一直泡在深水里。请家长陪你准备材料，种子不要放进嘴里。今天的故事就到这里，接下来停一停，再去动手观察吧。'
];
audioPrefs.part=Math.max(0,Math.min(2,Number(audioPrefs.part)||0));
function saveAudioPrefs(){try{localStorage.setItem(audioPrefsKey,JSON.stringify(audioPrefs))}catch{}}
function audioAction(el,fn,label){if(!el)return;el.setAttribute('role','button');el.tabIndex=0;el.setAttribute('aria-label',label);el.addEventListener('click',e=>{e.preventDefault();e.stopImmediatePropagation();fn()},true);el.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();e.stopImmediatePropagation();fn()}},true)}
function audioStop(status='paused'){speechGeneration++;if('speechSynthesis'in window)speechSynthesis.cancel();activeSpeech=null;audioStatus=status;saveAudioPrefs();renderAudio()}
function audioSpeakPart(part){
 if(!('speechSynthesis'in window)){audioStatus='unavailable';renderAudio();toast('此浏览器不支持语音试听，可展开字幕查看示例');return}
 if(part>=storyParts.length){audioPrefs.part=0;saveAudioPrefs();audioStatus='ended';activeSpeech=null;completeTask(1);renderAudio();toast('本集已结束，不自动播放下一集');return}
 audioPrefs.part=part;saveAudioPrefs();const generation=++speechGeneration;speechSynthesis.cancel();const utterance=new SpeechSynthesisUtterance(storyParts[part]);activeSpeech=utterance;utterance.lang='zh-CN';utterance.rate=audioPrefs.rate;
 const voice=speechSynthesis.getVoices().find(v=>v.lang==='zh-CN')||speechSynthesis.getVoices().find(v=>v.lang.startsWith('zh'));if(voice)utterance.voice=voice;
 audioStatus='loading';renderAudio();utterance.onstart=()=>{if(generation!==speechGeneration)return;audioStatus='playing';renderAudio()};
 utterance.onend=()=>{if(generation!==speechGeneration)return;audioSpeakPart(part+1)};
 utterance.onerror=e=>{if(generation!==speechGeneration||e.error==='canceled'||e.error==='interrupted')return;audioStatus='unavailable';activeSpeech=null;renderAudio();toast('语音未能播放，请检查系统中文语音，或展开字幕')};
 speechSynthesis.speak(utterance);
}
function audioToggle(){if(mediaMode==='video'){modal('动画预览说明','此原型保留动画展示入口，但尚未接入真实视频。可返回音频模式试听浏览器朗读。','返回听音频',()=>setMediaMode('audio'));return}if(audioStatus==='playing'||audioStatus==='loading'){speechSynthesis.pause();audioStatus='paused';renderAudio()}else if(audioStatus==='paused'&&activeSpeech){speechSynthesis.resume();audioStatus='playing';renderAudio()}else audioSpeakPart(audioPrefs.part)}
function setMediaMode(mode){audioStop();mediaMode=mode;renderAudio()}
const videoSample=document.createElement('div');videoSample.id='video-sample';videoSample.setAttribute('aria-label','动画预览占位，不是实际视频');videoSample.style.backgroundImage=getComputedStyle(id('XNzsS')).backgroundImage;id('UUT9G').insertBefore(videoSample,id('r8n0vr'));
const audioLabel=document.createElement('button');audioLabel.id='audio-toggle';audioLabel.className='audio-primary';id('r8n0vr').prepend(audioLabel);audioLabel.onclick=audioToggle;
const disclaimer=document.createElement('p');disclaimer.className='audio-prototype-note';disclaimer.textContent='原型：短篇示范旁白，使用浏览器中文朗读；不是完整6分钟课程。';id('r8n0vr').append(disclaimer);
function renderAudio(){
 id('I2rLF').classList.toggle('demo-hidden',mediaMode!=='audio');videoSample.classList.toggle('demo-hidden',mediaMode!=='video');
 id('Q31b2').classList.toggle('audio-mode-active',mediaMode==='audio');id('gslxa').classList.toggle('audio-mode-active',mediaMode==='video');
 id('Q31b2').style.background=mediaMode==='audio'?'#2e7358':'#e1eee5';id('gslxa').style.background=mediaMode==='video'?'#2e7358':'#e1eee5';text('lxgf9','听故事 · 默认');id('lxgf9').style.color=mediaMode==='audio'?'#fff':'#2e7358';id('lJyeY').style.color=mediaMode==='video'?'#fff':'#2e7358';
 audioLabel.textContent=mediaMode==='video'?'查看动画预览说明':audioStatus==='playing'||audioStatus==='loading'?'暂停收听':audioStatus==='paused'?'继续收听':audioStatus==='ended'?'再听一遍示范音频':'播放示范音频';
 text('RyyZb',mediaMode==='video'?'动画静态预览':`示范音频 · ${audioPrefs.part+1} / 3 段`);id('r51V3').style.width=(audioStatus==='ended'?100:audioPrefs.part/3*100)+'%';
 id('R0L0j').classList.toggle('demo-hidden',!audioPrefs.captions||mediaMode==='video');text('R0L0j',storyParts[audioPrefs.part]);text('KWDfY',audioPrefs.captions?'字幕 已开':'字幕 已关');text('k7lxcZ','语速 '+audioPrefs.rate.toFixed(1)+'×');
 const states={idle:'尚未开始 · 点击播放后可放下手机',loading:'正在准备语音 · 不必盯屏',playing:'正在收听 · 本集结束后停止',paused:'已暂停 · 可继续当前段落',ended:'本集已结束 · 不自动连播',unavailable:'语音不可用 · 请返回播放器查看字幕'};
 text('oQIUZ',states[audioStatus]);text('fgjp7',audioStatus==='ended'?'本集结束，去说说你的发现吧':'不必盯着屏幕 · 本集结束后停止');
 text('S0Lj2P','音频优先  ›');text('sfIXU',audioPrefs.captions?'开启  ›':'默认关闭  ›');text('m0rgR','每5分钟  ›');
 id('mKBbf')?.setAttribute('aria-label',audioStatus==='playing'?'暂停音频':'播放音频');
}
audioAction(id('Q31b2'),()=>setMediaMode('audio'),'切换为音频');
audioAction(id('gslxa'),()=>modal('请家长确认观看动画','手机默认以音频为主。确认后需通过家长验证；动画不会自动播放，收听进度保留。','家长验证后切换',()=>{pendingVideo=true;gateTo(9)}),'切换为可选视频');
audioAction(id('Ts2CK'),audioToggle,'播放或暂停音频');audioAction(id('HwTRs'),()=>toast('音量请用手机或电脑的音量键调节'),'音量说明');
audioAction(id('duhvQ'),()=>{audioPrefs.captions=!audioPrefs.captions;saveAudioPrefs();renderAudio()},'展开或收起音频字幕');
audioAction(id('aqWcE'),()=>{const options=[0.8,1,1.2];audioPrefs.rate=options[(options.indexOf(audioPrefs.rate)+1)%options.length];const playing=audioStatus==='playing';saveAudioPrefs();if(playing)audioSpeakPart(audioPrefs.part);renderAudio();toast('语速已调整为'+audioPrefs.rate+'倍')},'调整音频语速');
audioAction(id('H8tIh'),()=>go(33),'进入屏幕休息');audioAction(id('WOven'),()=>go(33),'进入屏幕休息');
audioAction(id('uH9E6'),()=>go(9),'返回播放器');audioAction(id('mKBbf'),audioToggle,'播放或暂停音频');audioAction(id('lLpCS'),()=>audioSpeakPart(Math.max(0,audioPrefs.part-1)),'重新听上一段');audioAction(id('n4r0X'),()=>audioSpeakPart(audioPrefs.part+1),'听下一段');audioAction(id('v8e0F9'),()=>{audioStop();go(1);toast('收听段落已保存到本机')},'保存并结束收听');
audioAction(demoPlay,()=>{audioStop('ended');completeTask(1);go(10)},'模拟听完本集');
for(const [node,part]of [['Zz3HJ',0],['rshCv',1],['rTMm6',2]])audioAction(id(node),()=>{setMediaMode('audio');audioSpeakPart(part)},'播放这一章节');
audioAction(id('iL8Ht'),()=>modal('手机默认音频优先','每次开始课程先进入音频模式。视频仍可通过家长验证主动切换，不会自动播放。','知道了'),'查看手机默认模式');
audioAction(id('bUGth'),()=>{audioPrefs.captions=!audioPrefs.captions;saveAudioPrefs();renderAudio();toast(audioPrefs.captions?'音频字幕已开启':'音频字幕已关闭')},'设置音频字幕');
audioAction(id('srKfR'),()=>modal('视频休息提醒','设计规则为观看视频每5分钟提示休息。原型没有接入真实视频计时；音频收听不计入视频时长。','知道了'),'视频提醒说明');
audioAction(id('ujBsD'),()=>modal('本集播完就停','不自动播放下一集。听、说、做总时长不等于屏幕观看时长。','知道了'),'自动连播默认关闭');
audioAction(id('mqT6R'),()=>speak(quizQuestions[quizIndex].question+'。请先口头说出你的想法，再请家长帮你选择答案。'),'听题后口头回答');
audioAction(id('r0UBNg'),()=>{if(answerChoice===''){go(12);speak(quizQuestions[quizIndex].why)}else if(answerChoice===quizQuestions[quizIndex].correct){go(12);speak(quizQuestions[quizIndex].why)}else{id('aFkL0').classList.remove('demo-hidden');text('L8QQck',quizQuestions[quizIndex].hint);speak(quizQuestions[quizIndex].hint)}},'口头回答后听讲解');
audioAction(id('NqYZZ'),()=>speak(id('HjzHs').textContent+'。这一段听完就停，先把手机放下，再和大人一起做。'),'播放当前步骤');
const originalAudioGo=go;
go=function(n,replace=false){const from=current;if(![9,33].includes(n)&&[9,33].includes(from))audioStop();else if(n!==from&&'speechSynthesis'in window&&!([9,33].includes(n)&&[9,33].includes(from)))speechSynthesis.cancel();originalAudioGo(n,replace);if(n===9){if(pendingVideo){mediaMode=from===27&&pin==='1234'?'video':'audio';pendingVideo=false}else if(![9,33,32].includes(from)){mediaMode='audio'}}renderAudio();if(n===33)$('#phone').classList.add('audio-rest-phone');else $('#phone').classList.remove('audio-rest-phone')};
const oldAudioReset=reset;reset=function(){audioStop('idle');audioPrefs={captions:false,rate:1,part:0};saveAudioPrefs();mediaMode='audio';pendingVideo=false;oldAudioReset();renderAudio()};
$('.context .callout').innerHTML='音频优先原型：使用浏览器中文语音试听。<br>动画仍是静态示意，未接入课程视频。<br>家长密码：<b>1234</b><br>短信验证码：<b>123456</b><br>HTML不能保证后台或锁屏持续播放。';
const steps=$$('.context .step strong');if(steps[1])steps[1].textContent='02 听、说、做';const hints=$$('.context .step small');if(hints[1])hints[1].textContent='听故事 → 说想法 → 亲子实践';
renderAudio();go(current,true);
