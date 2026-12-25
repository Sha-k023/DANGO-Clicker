const items=[
 {name:"うちわ",cost:15,click:1,auto:0},
 {name:"見習いさん",cost:50,click:0,auto:1},
 {name:"炭火コンロ",cost:300,click:0,auto:8},
 {name:"職人さん",cost:1500,click:10,auto:20},
 {name:"団子工場",cost:10000,click:0,auto:200},
 {name:"峠の茶屋",cost:60000,click:0,auto:900},
 {name:"名人の秘伝だれ",cost:300000,click:500,auto:2000},
 {name:"月見の神様",cost:2000000,click:0,auto:20000}
];
// 味: [名前, 見た目, クリック%, 自動%, 解放に必要な累計本数]
const FL=[
 ["ピンク","#f2a7b5",10,0,0],
 ["白","#fffaf0",5,5,0],
 ["緑","#9dbf6a",0,10,0],
 ["みたらし","linear-gradient(160deg,#f3c36b,#b86a1e)",8,2,3000],
 ["あんこ","#6b2f3a",2,8,15000],
 ["ごま","radial-gradient(#222 1.5px,#0000 2px) 0 0/9px 9px,#a7a29c",14,-2,60000],
 ["きなこ","#d9b45f",6,10,150000],
 ["いそべ","linear-gradient(#f6e7c8 30%,#1f3326 30% 72%,#f6e7c8 72%)",18,-3,400000],
 ["ずんだ","radial-gradient(#e4f2a8 1.5px,#0000 2px) 0 0/8px 8px,#7fb23a",3,16,800000]
];
const RECIPES=[
 {name:"花見団子",k:[0,1,2],click:30,auto:30,hint:"春の定番の三色"},
 {name:"逆さ花見",k:[2,1,0],click:0,auto:80,hint:"定番をひっくり返す"},
 {name:"紅白団子",k:[0,1,0],click:80,auto:0,hint:"おめでたい二色で挟む"},
 {name:"お月見団子",k:[1,1,1],click:0,auto:90,hint:"まんまるの月の色だけ"},
 {name:"甘じょっぱ串",k:[3,4,3],click:90,auto:20,hint:"しょうゆだれの間に甘いもの"},
 {name:"あんこ尽くし",k:[4,4,4],click:0,auto:120,hint:"甘党の夢"},
 {name:"黄金ごま串",k:[5,3,5],click:140,auto:0,hint:"黒い粒で黄金を包む"}
];
const KEY="dango-save";
const MAKE_AT=500;
const DROP=[0,1/250,1/800]; // 添字は今の所持数（2個目、3個目の確率）
const MAX_MOCHI=3;
const PER_RECIPE=5; // レシピ1つ発見ごとの永続ボーナス%
const $=id=>document.getElementById(id);
const fresh=()=>({n:0,total:0,own:items.map(()=>0),skewer:[0,1,2],made:false,found:[],ach:[],stock:FL.map(()=>1),v:4});
let s=fresh();
try{
  const d=JSON.parse(localStorage.getItem(KEY));
  if(d&&d.own){
    if(d.v===2)[d.own[0],d.own[1]]=[d.own[1]||0,d.own[0]||0];
    if(d.made===undefined)d.found=(d.found||[]).filter(x=>x!=="花見団子");
    s={...s,...d,v:4};
    // 以前の版の保存データは、餅を各1個に戻す（1回だけ）
    if(d.v!==4){s.stock=FL.map(()=>1);s.ach=s.ach.filter(a=>a!=="おまけの餅")}
  }
}catch(e){}
while(s.own.length<items.length)s.own.push(0);
while(s.stock.length<FL.length)s.stock.push(1);
s.total=Math.max(s.total||0,s.n);
const count=(k,f)=>k.filter(x=>x===f).length;
const enough=k=>k.every(f=>count(k,f)<=s.stock[f]);
if(!enough(s.skewer))s.skewer=[0,1,2];
const recipe=k=>RECIPES.find(r=>r.k.join()===k.join());
const effectOf=(k,r)=>k.reduce((t,f,i)=>({click:t.click+FL[f][2]*(3-i),auto:t.auto+FL[f][3]*(3-i)}),{click:r?r.click:0,auto:r?r.auto:0});
const withBook=e=>({click:e.click+s.found.length*PER_RECIPE,auto:e.auto+s.found.length*PER_RECIPE});
const bonus=()=>s.made?withBook(effectOf(s.skewer,recipe(s.skewer))):{click:0,auto:0};
const sign=v=>(v<0?"":"+")+v+"%";
const text=e=>`クリック ${sign(e.click)} ／ 自動 ${sign(e.auto)}`;
const fmt=n=>Math.floor(n).toLocaleString("ja-JP");
const rate=v=>(Math.floor(v*10+1e-6)/10).toLocaleString("ja-JP");
const perClick=(b=bonus())=>items.reduce((t,x,i)=>t+x.click*s.own[i],1)*(1+b.click/100);
const perSec=(b=bonus())=>items.reduce((t,x,i)=>t+x.auto*s.own[i],0)*(1+b.auto/100);
const earn=v=>{s.n+=v;s.total+=v};
function save(manual){
  try{localStorage.setItem(KEY,JSON.stringify(s));$("status").textContent=(manual?"保存しました ":"自動保存 ")+new Date().toLocaleTimeString("ja-JP",{hour:"2-digit",minute:"2-digit"})}
  catch(e){$("status").textContent="この環境では保存できません"}
}
let msgTimer;
function say(t){$("msg").textContent=t;clearTimeout(msgTimer);msgTimer=setTimeout(()=>$("msg").textContent="",3500)}

let qty=1;
const price=(i,k=0)=>Math.ceil(items[i].cost*1.15**(s.own[i]+k));
function deal(i){
  let n=0,c=0;
  if(qty){for(;n<qty;n++)c+=price(i,n)}
  else{while(c+price(i,n)<=s.n)c+=price(i,n++);if(!n){n=1;c=price(i)}}
  return {n,c};
}
const buttons=items.map((x,i)=>{
  const b=document.createElement("button");
  b.className="item";
  b.innerHTML='<span class="name"></span><span class="cost"></span><span class="desc"></span>';
  b.onclick=()=>{const {n,c}=deal(i);if(s.n>=c){s.n-=c;s.own[i]+=n;render();save()}};
  $("shop").appendChild(b);
  return b;
});
const visible=i=>i===0||s.own[i]>0||s.total>=items[i].cost*.7;
function renderShop(){
  let teaser=false;
  items.forEach((x,i)=>{
    const b=buttons[i],set=(q,t)=>{const e=b.querySelector(q);if(e.textContent!==t)e.textContent=t};
    if(visible(i)){
      const {n,c}=deal(i);
      b.hidden=false;b.disabled=s.n<c;
      set(".name",`${x.name}（所持 ${s.own[i]}）`);
      set(".cost",(n>1?`×${n}・`:"")+fmt(c)+"本");
      set(".desc",[x.click&&`1回 +${x.click}`,x.auto&&`毎秒 +${x.auto}`].filter(Boolean).join("、"));
    }else if(!teaser){
      teaser=true;b.hidden=false;b.disabled=true;
      set(".name","？？？");set(".cost","—");set(".desc","もっと団子を焼くと現れる");
    }else b.hidden=true;
  });
}

// 串
let draft=[...s.skewer],slot=0,known=null,shown="";
const POS=["上","中","下"];
const open=f=>s.total>=FL[f][4];
function ball(f){const b=document.createElement("span");b.className="ball";b.style.background=FL[f][1];return b}
function paint(){
  document.querySelectorAll("#dango i").forEach((e,i)=>e.style.background=FL[s.skewer[i]][1]);
  const r=recipe(s.skewer);
  $("bonus").textContent=s.made?`${r?r.name+"：":""}${text(bonus())}`:"";
}
// いまの串の効果
function drawPreview(){
  const r=recipe(s.skewer);
  const html=s.made?`<b>${r?r.name:"名もなき串"}</b>（${text(bonus())}）<div>1回 ${rate(perClick())} ／ 毎秒 ${rate(perSec())}</div>`:"味を選ぶと、すぐ串に反映されます";
  if(html!==shown)$("preview").innerHTML=shown=html;
}
function drawMaker(){
  draft.forEach((f,i)=>{
    const b=$("slots").children[i],label=document.createElement("span");
    label.textContent=`×${3-i}`;
    b.replaceChildren(ball(f),label);
    b.setAttribute("aria-pressed",i===slot);
    b.setAttribute("aria-label",`${POS[i]}の玉 ${FL[f][0]} 効果${3-i}倍`);
  });
  drawFlavors();drawPreview();
  $("found").textContent=`隠しレシピ ${s.found.length}/${RECIPES.length}（1つごとに全体 +${PER_RECIPE}%）`;
  $("book").replaceChildren(...RECIPES.map(r=>{
    const li=document.createElement("li"),t=document.createElement("span");
    li.append(t);
    if(!s.found.includes(r.name)){t.textContent=`？？？　ヒント：${r.hint}`;return li}
    t.textContent=`${r.name}（${r.k.map(f=>FL[f][0]).join("・")}）${text(effectOf(r.k,r))}`;
    const b=document.createElement("button");
    b.className="mini";b.disabled=!enough(r.k);b.textContent=b.disabled?"餅が足りない":"組む";b.style.flex="none";
    b.onclick=()=>{draft=[...r.k];applySkewer();showTab("make")};
    li.append(b);
    return li;
  }));
}
// 倍率は選んでいる段に合わせて表示する
function drawFlavors(){
  $("flavors").replaceChildren(...FL.map((x,f)=>{
    const b=document.createElement("button"),t=document.createElement("span"),small=document.createElement("small");
    b.disabled=!open(f);
    t.textContent=b.disabled?"？？？":x[0];
    small.textContent=b.disabled?`累計${fmt(x[4])}本`:`所持${s.stock[f]}個・${s.stock[f]>count(draft,f)?"残り"+(s.stock[f]-count(draft,f))+"個":"在庫なし"} 押${sign(x[2]*(3-slot))} 自${sign(x[3]*(3-slot))}`;
    t.append(small);b.append(ball(f),t);
    b.classList.toggle("out",!b.disabled&&count(draft,f)>=s.stock[f]);
    b.onclick=()=>{
      const others=draft.filter((x,i)=>i!==slot&&x===f).length;
      if(others>=s.stock[f])draft[draft.findIndex((x,i)=>i!==slot&&x===f)]=draft[slot];
      draft[slot]=f;slot=(slot+1)%3;applySkewer()};
    return b;
  }));
}
POS.forEach((_,i)=>{const b=document.createElement("button");b.onclick=()=>{slot=i;drawMaker()};$("slots").appendChild(b)});
function applySkewer(){
  s.skewer=[...draft];s.made=true;
  const r=recipe(draft);
  let note="";
  if(r&&!s.found.includes(r.name)){s.found.push(r.name);note=`隠しレシピ発見！ ${r.name}`}
  else if(!r&&RECIPES.some(x=>!s.found.includes(x.name)&&x.k.every(open)&&x.k.filter((f,i)=>f===draft[i]).length===2))note="惜しい！ あと1玉で何かできそう";
  $("near").textContent=note;say(note||"串を作り替えた");
  save();paint();render();drawMaker();
}

function unlock(){
  const make=s.made||s.total>=MAKE_AT, book=s.found.length>0;
  const count=FL.filter((_,f)=>open(f)).length;
  const key=[make,book,count].join();
  if(key===known)return;
  if(known!==null){
    const [m,,c]=known.split(",");
    if(make&&m==="false")say("「串」が解放された");
    else if(make&&count>+c)say("新しい味が増えた");
  }
  known=key;
  document.querySelector('[data-p="make"]').hidden=!make;
  document.querySelector('[data-p="book"]').hidden=!book;
  drawFlavors();
}
function showTab(id){
  document.querySelectorAll(".tab").forEach(t=>{const on=t.dataset.p===id;t.classList.toggle("on",on);t.setAttribute("aria-selected",on);$("p-"+t.dataset.p).hidden=!on});
  fit();
}
// 大きなパネルは、通常の2枚が占める高さに合わせる
function fit(){
  const m=document.querySelector("main"),stage=m.querySelector(".stage"),side=m.querySelector(".side");
  m.classList.remove("wide");side.style.height="";
  if($("p-make").hidden)return;
  const full=side.getBoundingClientRect().bottom-stage.getBoundingClientRect().top;
  const height=Math.min(full,innerHeight*.99-46); // 画面からはみ出さない
  m.classList.add("wide");side.style.height=height+"px";
  document.body.scrollTop=0;
}
addEventListener("resize",fit);
document.querySelector(".tabs").onclick=e=>{const t=e.target.closest(".tab");if(t)showTab(t.dataset.p)};
$("qty").onclick=e=>{const b=e.target.closest(".mini");if(!b)return;qty=+b.dataset.q;[...$("qty").children].forEach(x=>x.classList.toggle("on",x===b));render()};

// 実績: [名前, 条件の説明, 団子の味（上・中・下）, 達成したか]
const total=n=>()=>s.total>=n;
const ACH=[
 ["はじめの一本","団子を1本焼く",[0,1,2],total(1)],
 ["串が解放","累計500本",[2,1,0],total(MAKE_AT)],
 ["みたらし解放","累計3,000本",[3,-1,-1],total(FL[3][4])],
 ["あんこ解放","累計15,000本",[4,-1,-1],total(FL[4][4])],
 ["ごま解放","累計60,000本",[5,-1,-1],total(FL[5][4])],
 ["町の人気店","累計50万本",[0,3,4],total(500000)],
 ["百万本の団子屋","累計100万本",[3,4,5],total(1000000)],
 ["ひらめき","隠しレシピを1つ発見",[0,1,0],()=>s.found.length>=1],
 ["レシピ名人","隠しレシピを全部発見",[5,3,5],()=>s.found.length>=RECIPES.length],
 ["おまけの餅","焼いて餅を1個手に入れる",[0,-1,-1],()=>s.stock.some(n=>n>1)],
 ["きなこ解放","累計15万本",[6,-1,-1],total(FL[6][4])],
 ["いそべ解放","累計40万本",[7,-1,-1],total(FL[7][4])],
 ["ずんだ解放","累計80万本",[8,-1,-1],total(FL[8][4])]
];
const GOALS=[1,MAKE_AT,FL[3][4],FL[4][4],FL[5][4],500000,1000000,1,RECIPES.length,1,FL[6][4],FL[7][4],FL[8][4]];
// 未達成のカードに進み具合を出す
function drawBars(){
  if($("p-ach").hidden)return;
  $("achs").querySelectorAll(".bar u").forEach(u=>{
    const i=+u.dataset.i,v=i<7||i>9?s.total:i<9?s.found.length:+s.stock.some(n=>n>1);
    u.style.width=Math.min(100,v/GOALS[i]*100)+"%";
  });
}
let quiet=true,drawn=-1; // 読み込み時に達成済みの分は通知しない
const owned=f=>[0,1,2].map(i=>i<s.stock[f]?f:-1);
function icon(k){
  const e=document.createElement("span");e.className="icon";
  e.append(...k.filter(f=>f>=0).map(f=>{const i=document.createElement("i");i.style.background=f<0?"#222":FL[f][1];return i}));
  return e;
}
function row(tag,a,title,sub){
  const e=document.createElement(tag),t=document.createElement("span"),b=document.createElement("b"),m=document.createElement("small");
  b.textContent=title;m.textContent=sub;m.style.display="block";
  t.append(b,m);e.append(icon(a[2]),t);
  return e;
}
function checkAch(){
  ACH.forEach(a=>{
    if(s.ach.includes(a[0])||!a[3]())return;
    s.ach.push(a[0]);
    if(quiet)return;
    const e=row("div",a,a[0],"実績解除 "+a[1]);
    $("toast").append(e);setTimeout(()=>e.remove(),4500);
  });
  quiet=false;
  if(drawn===s.ach.length){drawBars();return}
  drawn=s.ach.length;
  $("achcount").textContent=`実績 ${drawn}/${ACH.length}`;
  $("achs").replaceChildren(...ACH.map(a=>{
    const m=a[2][1]<0&&a[2][0]>2; // みたらし・あんこ・ごま
    const li=row("li",m?[,,owned(a[2][0])]:a,a[0],a[1]);
    if(!s.ach.includes(a[0])){
      li.className="locked";
      const bar=document.createElement("span"),u=document.createElement("u");
      bar.className="bar";u.dataset.i=ACH.indexOf(a);bar.append(u);li.lastChild.append(bar);
    }
    return li;
  }));
  drawBars();
}
function render(){
  checkAch();
  $("count").textContent=fmt(s.n)+"本";
  $("rate").textContent=`1回 +${rate(perClick())} ／ 毎秒 +${rate(perSec())}`;
  $("mcount").textContent=`${$("count").textContent}（毎秒 +${rate(perSec())}）`;
  unlock();
  renderShop();
  drawPreview();
}
// 焼いていると、たまに餅が出る
function drop(){
  const list=FL.map((_,f)=>f).filter(f=>open(f)&&s.stock[f]<MAX_MOCHI);
  if(!list.length)return;
  const f=list[Math.floor(Math.random()*list.length)];
  if(Math.random()>=DROP[s.stock[f]]*(f<3?1:1/3))return; // みたらし以降は3分の1
  s.stock[f]++;
  say(`${FL[f][0]}の餅が出た！（所持 ${s.stock[f]}個）`);
  const e=row("div",[,,owned(f)],`${FL[f][0]}の餅をゲット`,`所持 ${s.stock[f]}個`);
  $("toast").append(e);setTimeout(()=>e.remove(),4500);
  drawMaker();save();
  drawn=-1; // 実績の餅の絵を描き直す
}
$("dango").onclick=()=>{earn(perClick());drop();render()};
$("save").onclick=()=>save(true);
let last=Date.now();
setInterval(()=>{const now=Date.now();earn(perSec()*(now-last)/1000);last=now;render()},100);
setInterval(save,3000);
const MSGS=['本当に最初からやり直しますか?','本当に? 保存データも消えます'];
const LABELS=['はい','はい、消します'];
let step=0,timer;
function cancelReset(){clearTimeout(timer);step=0;$("reset").textContent="最初から";$("warn").textContent=""}
$("reset").onclick=()=>{
  if(step<MSGS.length){
    $("warn").textContent=MSGS[step];$("reset").textContent=LABELS[step];step++;
    clearTimeout(timer);timer=setTimeout(cancelReset,4000);return;
  }
  cancelReset();$("toast").replaceChildren();s=fresh();draft=[...s.skewer];slot=0;known=null;$("near").textContent="";save();showTab("shop");paint();drawMaker();render();
  $("msg").textContent="団子を押して焼こう";
};
paint();drawMaker();render();
