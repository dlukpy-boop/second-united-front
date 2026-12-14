(() => {
"use strict";
const people=[
["zxl","張學良",230,610],["yhc","楊虎城",420,610],
["zel","周恩來",760,610],["szw","宋子文",950,610],
["sml","宋美齡",1140,610],["cks","蔣介石",1390,610]];
function render(v,n){
v.innerHTML="";
n.innerHTML=`<section class="neg19-stage" aria-label="西安談判人物教學舞台">
<img class="neg19-backdrop" src="assets/negotiation/bg-confirmed.png" alt="張學良公館及高桂滋公館剪紙舞台，人物位置為教學示意">
<div class="neg19-building neg19-building-left">張學良公館</div><div class="neg19-building neg19-building-right">高桂滋公館</div>
<div class="neg19-date"><span>1936 年 12 月 24 日</span></div>
<div class="neg19-players">${people.map(([id,name],i)=>`<button type="button" class="neg19-paper" data-person="${id}" aria-label="${name}，可拖曳" style="--delay:${.65+i*.09}s"><img draggable="false" src="assets/negotiation/${id}.png" alt="${name}獨立人物紙牌"><span>${name}</span></button>`).join("")}</div>
<div class="juice-slide-header pos-bl"><span class="jsh-num">19</span><h2 class="jsh-title">西安談判</h2></div>
<div class="neg19-tools">${window.XianMedia.button("interview","晚年訪談・原聲15秒","position:static;font-size:22px;")}<button type="button" data-neg-reset>重置人物</button><button type="button" data-neg-copy aria-expanded="true">收起解說 −</button></div>
<article class="neg19-copy"><p>1936年12月24日，周恩來在西安會見蔣介石。經各方斡旋，蔣介石作出<strong>口頭承諾</strong>，同意<span>停止剿共、推動聯共抗日。</span></p><small>人物位置為教學情境示意。</small></article>
</section>`;
mount(n.querySelector(".neg19-stage"));
}
function mount(root){
const layer=root.querySelector(".neg19-players");
const buttons=[...layer.querySelectorAll(".neg19-paper")];
let drag=null;
const place=(el,x,y)=>{const maxX=layer.clientWidth-el.offsetWidth,maxY=layer.clientHeight-el.offsetHeight;
x=Math.max(0,Math.min(maxX,x)); y=Math.max(0,Math.min(maxY,y));
el.style.left=x+"px";el.style.top=y+"px";el.style.zIndex=String(Math.round(y+el.offsetHeight));};
const reset=()=>{if(drag){try{drag.el.releasePointerCapture(drag.pointer);}catch{} drag.el.classList.remove("is-held");drag=null;}
buttons.forEach((el,i)=>{place(el,people[i][2]-90,people[i][3]-220);});};
reset();
root.querySelector("[data-neg-reset]").onclick=reset;
const copy=root.querySelector(".neg19-copy"),toggle=root.querySelector("[data-neg-copy]");
toggle.onclick=()=>{copy.hidden=!copy.hidden;toggle.setAttribute("aria-expanded",String(!copy.hidden));toggle.textContent=copy.hidden?"歷史解說 ＋":"收起解說 −";};
const finish=(el)=>{if(!drag||drag.el!==el)return;const pid=drag.pointer;drag=null;el.classList.remove("is-held");place(el,parseFloat(el.style.left),parseFloat(el.style.top));try{el.releasePointerCapture(pid);}catch{}const img=el.querySelector("img");img.animate([{transform:"translateY(-6px)"},{transform:"translateY(1px)"},{transform:"translateY(0)"}],{duration:180,easing:"ease-out"});};
buttons.forEach(el=>{
el.onpointerdown=e=>{if(drag)return;e.preventDefault();e.stopPropagation();const r=layer.getBoundingClientRect();drag={el,pointer:e.pointerId,x:e.clientX,y:e.clientY,left:parseFloat(el.style.left),top:parseFloat(el.style.top),sx:layer.clientWidth/r.width,sy:layer.clientHeight/r.height};el.setPointerCapture(e.pointerId);el.classList.add("is-held");el.style.zIndex="3000";el.focus({preventScroll:true});};
el.onpointermove=e=>{if(!drag||drag.el!==el||drag.pointer!==e.pointerId)return;e.preventDefault();place(el,drag.left+(e.clientX-drag.x)*drag.sx,drag.top+(e.clientY-drag.y)*drag.sy);el.style.zIndex="3000";};
el.onpointerup=()=>finish(el);el.onpointercancel=()=>finish(el);el.onlostpointercapture=()=>finish(el);
el.onkeydown=e=>{const delta={ArrowLeft:[-12,0],ArrowRight:[12,0],ArrowUp:[0,-12],ArrowDown:[0,12]}[e.key];if(delta){e.preventDefault();e.stopPropagation();place(el,parseFloat(el.style.left)+delta[0],parseFloat(el.style.top)+delta[1]);}};
});
}
window.XianNegotiation={render};
})();