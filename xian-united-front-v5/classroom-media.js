(() => {
  'use strict';
  const root = 'assets/classroom-media/';
  const clips = {
    bio: {title:'張學良生平｜皇姑屯事件至東北易幟', detail:'民視節目・原聲｜2分14秒'},
    short: {title:'張學良生平｜童年與家世', detail:'民視節目・原聲｜18秒'},
    extra: {title:'人物花絮｜網球、舞會與趙四小姐', detail:'民視節目・原聲｜1分26秒'},
    reuters: {title:'1936年12月26日｜蔣介石返抵南京', detail:'歷史影片｜路透社・靜音旁述｜12秒', muted:true},
    students: {title:'1936年12月9日・西安學生請願（節目配圖）', detail:'民視節目配圖｜約10秒', muted:true},
    soong: {title:'1936年12月22日｜宋美齡赴西安', detail:'民視節目影像｜約10秒', muted:true},
    interview: {title:'張學良親述「停止內戰」', detail:'晚年訪談・原聲｜15秒'}
  };
  let modal, video, returnFocus, timelineWasPaused=false, pausedVideos=[], inertElements=[];
  function button(key,label,style='',step=0) {
    return `<button type="button" class="classroom-media-button interactive" data-anim="paper-rise" data-media="${key}" data-step="${step}" style="${style}"><span aria-hidden="true">▶</span> ${label}</button>`;
  }
  function isOpen(){return !!modal && !modal.hidden;}
  function close(){
    if(!isOpen())return;
    video.pause();video.removeAttribute('src');video.load();modal.hidden=true;
    inertElements.forEach(([el,value])=>el.inert=value);inertElements=[];
    if(window.gsap && !timelineWasPaused)gsap.globalTimeline.resume();
    document.getElementById('stage').classList.remove('classroom-media-active');
    pausedVideos.forEach(v=>{if(v.isConnected)v.play().catch(()=>{});});pausedVideos=[];
    if(returnFocus?.isConnected)returnFocus.focus({preventScroll:true});
  }
  function begin(){
    if(isOpen())return;
    returnFocus=document.activeElement;
    timelineWasPaused=window.gsap?gsap.globalTimeline.paused():false;
    if(window.gsap)gsap.globalTimeline.pause();
    document.getElementById('stage').classList.add('classroom-media-active');
    pausedVideos=[...document.querySelectorAll('video')].filter(v=>v!==video&&!v.paused);
    pausedVideos.forEach(v=>v.pause());
    inertElements=[...document.getElementById('stage').children].filter(el=>el!==modal).map(el=>[el,el.inert]);
    inertElements.forEach(([el])=>el.inert=true);
    modal.hidden=false;
  }
  function play(key){
    const clip=clips[key];if(!clip)return;
    begin();
    modal.querySelector('.classroom-media-choices').hidden=true;
    modal.querySelector('.classroom-media-player').hidden=false;
    modal.querySelector('h2').textContent=clip.title;
    modal.querySelector('.classroom-media-detail').textContent=clip.detail;
    video.pause();video.muted=!!clip.muted;video.defaultMuted=!!clip.muted;
    video.poster=root+key+'-poster.jpg';video.src=root+key+'.mp4';
    modal.querySelector('.classroom-media-error').hidden=true;
    video.load();video.play().catch(()=>{});
    modal.querySelector('[data-media-close]').focus({preventScroll:true});
  }
  function choose(){
    begin();video.pause();
    modal.querySelector('h2').textContent='張學良生平';
    modal.querySelector('.classroom-media-detail').textContent='選擇一段播放';
    modal.querySelector('.classroom-media-player').hidden=true;
    modal.querySelector('.classroom-media-choices').hidden=false;
    modal.querySelector('[data-media-pick]').focus({preventScroll:true});
  }
  function init(){
    modal=document.createElement('section');modal.className='classroom-media-modal';modal.hidden=true;
    modal.setAttribute('role','dialog');modal.setAttribute('aria-modal','true');modal.setAttribute('aria-labelledby','classroom-media-title');
    modal.innerHTML=`<div class="classroom-media-sheet"><header><div><h2 id="classroom-media-title"></h2><p class="classroom-media-detail"></p></div><button type="button" data-media-close>返回簡報 ×</button></header>
      <div class="classroom-media-choices" hidden><button type="button" data-media-pick="bio"><strong>皇姑屯事件至東北易幟</strong><span>主選・2分14秒・原聲</span></button><button type="button" data-media-pick="short"><strong>童年與家世</strong><span>短版・18秒・原聲</span></button></div>
      <div class="classroom-media-player"><video controls playsinline preload="none" aria-label="歷史影片播放器"></video><p class="classroom-media-error" hidden>影片暫時未能載入，請按播放重試，或返回簡報。</p></div></div>`;
    document.getElementById('stage').appendChild(modal);video=modal.querySelector('video');
    modal.querySelector('[data-media-close]').onclick=close;
    video.onended=close;
    video.onerror=()=>{modal.querySelector('.classroom-media-error').hidden=false;};
    modal.addEventListener('click',event=>{const pick=event.target.closest('[data-media-pick]');if(pick)play(pick.dataset.mediaPick);if(event.target===modal)close();});
    document.addEventListener('click',event=>{const trigger=event.target.closest('[data-media]');if(!trigger)return;event.preventDefault();event.stopPropagation();trigger.dataset.media==='biography'?choose():play(trigger.dataset.media);},true);
    window.addEventListener('keydown',event=>{
      if(!isOpen())return;
      event.stopImmediatePropagation();
      if(event.key==='Escape'){event.preventDefault();close();}
      if(event.key==='Tab'){
        const focusable=[...modal.querySelectorAll('button,video')].filter(el=>el.getClientRects().length&&!el.disabled);
        const i=focusable.indexOf(document.activeElement);
        if(event.shiftKey&&i<=0){event.preventDefault();focusable.at(-1)?.focus();}
        else if(!event.shiftKey&&i===focusable.length-1){event.preventDefault();focusable[0]?.focus();}
      }
    },true);
    ['touchstart','touchend','touchcancel'].forEach(type=>modal.addEventListener(type,event=>event.stopPropagation(),{passive:true}));
  }
  window.XianMedia={button,isOpen,close,play};
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init);else init();
})();
