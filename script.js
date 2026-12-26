const items=[
 {name:"うちわ",cost:15,click:1,auto:0},
 {name:"見習いさん",cost:50,click:0,auto:1},
 {name:"炭火コンロ",cost:300,click:0,auto:8},
 {name:"職人さん",cost:1500,click:10,auto:20},
 {name:"団子工場",cost:10000,click:0,auto:200},
 {name:"峠の茶屋",cost:60000,click:0,auto:900},
 {name:"名人の秘伝だれ",cost:300000,click:500,auto:2000},
 {name:"月見の神様",cost:2000000,click:0,auto:20000},
 {name:"団子の飛脚便",cost:15000000,click:0,auto:120000},
 {name:"龍の炭火",cost:100000000,click:20000,auto:650000},
 {name:"団子の都",cost:800000000,click:0,auto:4500000},
 {name:"銀河の串打ち台",cost:6000000000,click:500000,auto:30000000},
 {name:"星雲の蒸し器",cost:45000000000,click:0,auto:220000000},
 {name:"時を超える茶屋",cost:350000000000,click:0,auto:1600000000},
 {name:"並行世界の団子屋",cost:2800000000000,click:20000000,auto:12000000000},
 {name:"団子の惑星",cost:22000000000000,click:0,auto:90000000000},
 {name:"団子銀行",cost:180000000000000,click:0,auto:700000000000},
 {name:"団子創世の釜",cost:1500000000000000,click:5000000000,auto:5500000000000}
];
// 施設の生産量の倍率。大きくするほど進みが早くなる（1で調整前と同じ）
const EASE=2;
items.forEach(x=>{x.click*=EASE;x.auto*=EASE});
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
 ["ずんだ","radial-gradient(#e4f2a8 1.5px,#0000 2px) 0 0/8px 8px,#7fb23a",3,16,800000],
 ["黒みつ","linear-gradient(160deg,#7a4522,#2b1408)",14,8,2000000],
 ["かぼちゃ","radial-gradient(#fbe3a1 1.5px,#0000 2px) 0 0/10px 10px,#e8912d",4,20,5000000],
 ["いちご","radial-gradient(#fff3b0 1px,#0000 1.5px) 0 0/8px 8px,#e2455a",24,2,12000000],
 ["抹茶","linear-gradient(160deg,#8fae4a,#4f6b1f)",6,24,30000000],
 ["くるみ","radial-gradient(#7a4a22 2px,#0000 3px) 0 0/11px 11px,#c99b64",28,0,70000000],
 ["さくら","radial-gradient(#fff 2px,#0000 3px) 0 0/12px 12px,#f48fb1",16,16,150000000],
 ["よもぎ","radial-gradient(#2f4a24 1.5px,#0000 2px) 0 0/7px 7px,#62804a",2,32,400000000],
 ["栗","linear-gradient(#8a4b1f 35%,#f2c14e 35%)",34,4,1000000000],
 ["紫いも","linear-gradient(160deg,#a983c9,#5e3a86)",8,34,3000000000],
 ["塩","radial-gradient(#9fc4d8 1px,#0000 1.5px) 0 0/6px 6px,#f4f8fa",44,-4,10000000000],
 ["チーズ","radial-gradient(#e0a100 2px,#0000 3px) 0 0/13px 13px,#ffd95e",30,20,40000000000],
 ["チョコ","repeating-linear-gradient(45deg,#4a2414 0 6px,#f3d9b1 6px 9px)",12,44,200000000000],
 ["ラムネ","radial-gradient(#fff 1.5px,#0000 2px) 0 0/9px 9px,#7ecbe8",52,4,1000000000000],
 ["しょうゆバター","linear-gradient(160deg,#ffe08a 30%,#a5601c)",24,40,10000000000000],
 ["金箔","linear-gradient(135deg,#fff6c2,#e8b923 40%,#fff1a0 60%,#b98500)",50,50,100000000000000],
 ["???","#82af3c",0,0,Infinity] // 隠しの味。累計本数では解放されない
];
const RECIPES=[
 {name:"花見団子",k:[0,1,2],click:30,auto:30,hint:"春の定番の三色"},
 {name:"逆さ花見",k:[2,1,0],click:0,auto:80,hint:"定番をひっくり返す"},
 {name:"紅白団子",k:[0,1,0],click:80,auto:0,hint:"おめでたい二色で挟む"},
 {name:"お月見団子",k:[1,1,1],click:0,auto:90,hint:"まんまるの月の色だけ"},
 {name:"甘じょっぱ串",k:[3,4,3],click:90,auto:20,hint:"しょうゆだれの間に甘いもの"},
 {name:"あんこ尽くし",k:[4,4,4],click:0,auto:120,hint:"甘党の夢"},
 {name:"黄金ごま串",k:[5,3,5],click:140,auto:0,hint:"黒い粒で黄金を包む"},
 {name:"黒蜜きなこ串",k:[6,9,6],click:100,auto:100,hint:"黄色い粉に黒いとろみを挟む"},
 {name:"収穫祭の串",k:[10,4,8],click:0,auto:180,hint:"橙・小豆・若緑の秋の実り"},
 {name:"いちご大福串",k:[1,11,4],click:200,auto:40,hint:"白い衣と赤い実とあんこ"},
 {name:"抹茶あんみつ串",k:[12,1,4],click:60,auto:160,hint:"苦みと甘みで白を挟む"},
 {name:"春らんまん串",k:[14,1,15],click:90,auto:160,hint:"薄紅、白、野の草の緑"},
 {name:"森の恵み串",k:[13,16,15],click:220,auto:80,hint:"木の実ふたつと野の草"},
 {name:"実りの秋串",k:[16,17,10],click:120,auto:220,hint:"山と畑の秋の味"},
 {name:"紫雲串",k:[17,14,1],click:100,auto:250,hint:"紫、薄紅、白の夕空"},
 {name:"塩あんこ抹茶",k:[18,4,12],click:280,auto:80,hint:"白い粒で甘さを締め、渋みで結ぶ"},
 {name:"チーズみたらし串",k:[19,3,7],click:250,auto:150,hint:"とろける黄色、甘辛いたれ、黒い衣"},
 {name:"冬の贈り物",k:[1,20,11],click:120,auto:300,hint:"雪の白、ほろ苦い茶、赤い実"},
 {name:"夏祭り串",k:[21,11,12],click:350,auto:100,hint:"青い泡、赤い実、緑の粉"},
 {name:"屋台の香り",k:[22,7,3],click:300,auto:220,hint:"しょうゆの香りを三つ重ねて"},
 {name:"黄金花見",k:[0,23,2],click:300,auto:300,hint:"定番の真ん中を輝かせる"},
 {name:"天地創造串",k:[23,21,20],click:450,auto:450,hint:"金、青、こげ茶。世界の始まり"},
 {name:"何かを想ふ",k:[1,23,1],click:0,auto:0,secret:true,gives:1,hint:"雪のような白で、輝きを挟む"},
 {name:"懐かしい香り",k:[1,24,1],click:0,auto:0,label:"...??",gives:2,hint:"雪のような白で、遠い記憶を挟む"},
 {name:"郷愁を誘う",k:[24,23,24],click:0,auto:0,label:"...???",gives:3,hint:"遠い記憶ふたつで、輝きを挟む"},
 {name:"あの猫の好物",k:[24,24,24],click:0,auto:0,hint:"遠い記憶だけを、三つ"}
];
// 1回だけ買える強化: [名前, 対象の施設の番号, 価格]。対象を10個持つと現れ、その施設の効果が2倍になる
const NEED=10;
const BOONS=["大うちわ","見習いの心得","備長炭","職人の勘","工場の増築","茶屋の縁台","秘伝の継ぎ足し","十五夜のお供え","飛脚の健脚","龍の息吹","都の大通り","銀河の竹串"]
  .map((name,i)=>[name,i,items[i].cost*25]);
const SECRET=FL.length-1,SECRET_CLICKS=1000;
const startStock=()=>FL.map((_,f)=>f===SECRET?0:1);
const KEY="dango-save";
const MAKE_AT=500;
const DROP=[0,1/200,1/450]; // ピンク・白・緑。添字は今の所持数（2個目、3個目の確率）
// みたらし以降は味ごとに確率が下がる。1個増える分は 1/値、2個目はその3分の1
const chance=(f,n)=>f<3?DROP[n]:1/((1500+250*(f-3))*(n===1?1:3)); // みたらしから順に 1/1500, 1/1750, …
const MAX_MOCHI=3;
const PER_RECIPE=5; // レシピ1つ発見ごとの永続ボーナス%
const $=id=>document.getElementById(id);
const fresh=()=>({n:0,total:0,own:items.map(()=>0),skewer:[0,1,2],made:false,found:[],ach:[],up:[],gold:0,stock:startStock(),secret:0,secret2:0,secret3:0,white:false,v:4});
let s=fresh();
try{
  const d=JSON.parse(localStorage.getItem(KEY));
  if(d&&d.own){
    if(d.v===2)[d.own[0],d.own[1]]=[d.own[1]||0,d.own[0]||0];
    if(d.made===undefined)d.found=(d.found||[]).filter(x=>x!=="花見団子");
    s={...s,...d,v:4};
    // 以前の版の保存データは、餅を各1個に戻す（1回だけ）
    if(d.v!==4){s.stock=startStock();s.ach=s.ach.filter(a=>a!=="おまけの餅")}
  }
}catch(e){}
s.found=s.found.map(x=>x==="白金の串"?"何かを想ふ":x); // レシピの改名
while(s.own.length<items.length)s.own.push(0);
while(s.stock.length<FL.length)s.stock.push(startStock()[s.stock.length]);
s.total=Math.max(s.total||0,s.n);
// あの猫の好物を共有すると、隠しの味は名前も色もこの先ずっと変わる
const isWhite=f=>s.white&&f===SECRET;
const CAT=RECIPES.find(r=>r.k.every(f=>f===SECRET)); // ???を3つ刺した串
function applyWhite(){
  FL[SECRET][0]=s.white?"彼方を探して":"???";FL[SECRET][1]=s.white?"#ffffff":"#82af3c";
  const [old,name]=s.white?["あの猫の好物","あの猫の行方"]:["あの猫の行方","あの猫の好物"];
  CAT.name=name;s.found=s.found.map(x=>x===old?name:x); // 発見済みの記録も引き継ぐ
  CAT.fixed=CAT.click=CAT.auto=s.white?600:0; // fixedは、ほかのボーナスを足さない固定の効果
  CAT.label=s.white?"":"クリック 0% ／ 自動 0%";
}
applyWhite();
const count=(k,f)=>k.filter(x=>x===f).length;
const enough=k=>k.every(f=>count(k,f)<=s.stock[f]);
if(!enough(s.skewer))s.skewer=[0,1,2];
const recipe=k=>RECIPES.find(r=>r.k.join()===k.join());
const effectOf=(k,r)=>k.reduce((t,f,i)=>({click:t.click+FL[f][2]*(3-i),auto:t.auto+FL[f][3]*(3-i)}),{click:r?r.click:0,auto:r?r.auto:0});
const withBook=e=>({click:e.click+s.found.length*PER_RECIPE,auto:e.auto+s.found.length*PER_RECIPE});
const bonus=()=>{
  if(!s.made)return {click:0,auto:0};
  const r=recipe(s.skewer);
  return r&&r.fixed!==undefined?{click:r.fixed,auto:r.fixed}:withBook(effectOf(s.skewer,r));
};
const sign=v=>(v<0?"":"+")+v+"%";
const text=(e,r)=>r&&(r.label||r.secret)?r.label||"…?":`クリック ${sign(e.click)} ／ 自動 ${sign(e.auto)}`; // secretのレシピは効果を伏せる
// 1万以上は上から4桁を「万・億・兆・京・垓」で表す。持っている数は切り捨て、価格(up)は切り上げ
const UNITS=[[1e20,"垓"],[1e16,"京"],[1e12,"兆"],[1e8,"億"],[1e4,"万"]];
function fmt(n,up){
  const i=UNITS.findIndex(u=>n>=u[0]);
  if(i<0)return Math.floor(n).toLocaleString("ja-JP");
  const [size,name]=UNITS[i],v=n/size,d=10**Math.max(0,4-String(Math.floor(v)).length);
  const r=(up?Math.ceil(v*d-1e-6):Math.floor(v*d+1e-6))/d;
  if(r>=10000&&i>0)return fmt(r*size,up); // 切り上げで次の単位になる場合
  return r.toLocaleString("ja-JP",{maximumFractionDigits:3,useGrouping:r>=10000})+name;
}
const rate=v=>v>=1e4?fmt(v):(Math.floor(v*10+1e-6)/10).toLocaleString("ja-JP");
const mult=i=>i<BOONS.length&&s.up.includes(BOONS[i][0])?2:1;
const perClick=(b=bonus())=>items.reduce((t,x,i)=>t+x.click*s.own[i]*mult(i),1)*(1+b.click/100)*boost("click");
const perSec=(b=bonus())=>items.reduce((t,x,i)=>t+x.auto*s.own[i]*mult(i),0)*(1+b.auto/100)*boost("auto");
const earn=v=>{s.n+=v;s.total+=v};
function save(manual){
  try{localStorage.setItem(KEY,JSON.stringify(s));$("status").textContent=(manual?"保存しました ":"自動保存 ")+new Date().toLocaleTimeString("ja-JP",{hour:"2-digit",minute:"2-digit"})}
  catch(e){$("status").textContent="この環境では保存できません"}
}
// 金の団子で一時的にかかる倍率（保存はしない）
let buff=null;
function boost(kind){return buff&&buff.kind===kind&&Date.now()<buff.until?buff.x:1}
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
const boons=BOONS.map(([name,i,cost])=>{
  const b=document.createElement("button");
  b.className="item boon";
  b.innerHTML='<span class="name"></span><span class="cost"></span><span class="desc"></span>';
  b.querySelector(".name").textContent=`★ ${name}`;
  b.querySelector(".cost").textContent=fmt(cost,true)+"本";
  b.querySelector(".desc").textContent=`${items[i].name}の効果が2倍（1回限り）`;
  b.onclick=()=>{if(s.n>=cost&&!s.up.includes(name)){s.n-=cost;s.up.push(name);say(`${name}を手に入れた`);render();save()}};
  $("shop").before(b);
  return b;
});
const visible=i=>i===0||s.own[i]>0||s.total>=items[i].cost*.7;
function renderShop(){
  BOONS.forEach(([name,i,cost],k)=>{
    boons[k].hidden=s.up.includes(name)||s.own[i]<NEED;
    boons[k].disabled=s.n<cost;
  });
  let teaser=false;
  items.forEach((x,i)=>{
    const b=buttons[i],set=(q,t)=>{const e=b.querySelector(q);if(e.textContent!==t)e.textContent=t};
    if(visible(i)){
      const {n,c}=deal(i);
      b.hidden=false;b.disabled=s.n<c;
      set(".name",`${x.name}（所持 ${s.own[i]}）`);
      set(".cost",(n>1?`×${n}・`:"")+fmt(c,true)+"本");
      set(".desc",[x.click&&`1回 +${fmt(x.click*mult(i))}`,x.auto&&`毎秒 +${fmt(x.auto*mult(i))}`].filter(Boolean).join("、"));
    }else if(!teaser){
      teaser=true;b.hidden=false;b.disabled=true;
      set(".name","？？？");set(".cost","—");set(".desc","もっと団子を焼くと現れる");
    }else b.hidden=true;
  });
}

// 串
let draft=[...s.skewer],slot=0,known=null,shown="";
const POS=["上","中","下"];
const open=f=>f===SECRET?s.stock[f]>0:s.total>=FL[f][4];
// 白猫の団子: 玉を直径100とした座標で [形, 塗り, 線の色, 線の太さ] を重ねる
const INK="#4a2b2f";
// 黒いドット絵のサングラス（横22×縦5マス）。[x, y, 幅]
const LENS=[[0,0,22],[1,1,9],[12,1,9],[2,2,8],[13,2,8],[3,3,6],[14,3,6],[4,4,4],[15,4,4]];
const DOTS=[3,14].flatMap(x=>[[x,1],[x+2,1],[x+1,2],[x+3,2],[x+2,3]]);
const pixels=(list,color)=>list.map(([x,y,w=1])=>{const u=128/22;return [`M${-14+x*u} ${32+y*u}h${w*u+.3}v${u+.3}h${-w*u-.3}z`,color]});
const CAT_EARS=[
  ["M7 30L6-16L42 3","#fff",INK,4],["M93 30L94-16L58 3","#fff",INK,4], // 耳
  ["M13 20L12-6L32 6Z","#f6b8c4"],["M87 20L88-6L68 6Z","#f6b8c4"]
]; // 耳はいちばん上の玉だけ
const CAT_FACE=[
  ...pixels(LENS,"#000"),...pixels(DOTS,"#fff"),
  ["M43 65Q50 62 57 65Q54 72 50 73Q46 72 43 65Z","#e8879b"], // 鼻
  ["M50 73V77M50 77Q45 83 40 78M50 77Q55 83 60 78",null,INK,2.5], // 口
  ["M30 72L-14 66M30 78L-12 82M70 72L114 66M70 78L112 82",null,"#8d8494",1.8] // ひげ
];
// いちばん下の玉だけに付ける、ふさふさのしっぽ
const CAT_TAIL=[["M86 82Q108 94 126 78Q142 62 132 46Q146 38 138 26Q132 8 116 14Q100 22 110 42Q118 58 104 64Q96 68 90 64Z","#fff",INK,4]];
const catUrl=shapes=>`url("data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="-30 -22 180 132">${shapes.map(([d,fill,line,w])=>`<path d="${d}" fill="${fill||"none"}" stroke="${line||"none"}" stroke-width="${w||0}" stroke-linejoin="round" stroke-linecap="round"/>`).join("")}</svg>`)}")`;
document.documentElement.style.setProperty("--cat",catUrl(CAT_FACE));
document.documentElement.style.setProperty("--head",catUrl([...CAT_EARS,...CAT_FACE]));
document.documentElement.style.setProperty("--tail",catUrl([...CAT_TAIL,...CAT_FACE]));
const shades=()=>s.white&&s.skewer.every(f=>f===SECRET); // あの猫の行方のときだけ
function ball(f){const b=document.createElement("span");b.className="ball";b.classList.toggle("white",isWhite(f));b.style.background=FL[f][1];return b}
function paint(){
  document.querySelectorAll("#dango i").forEach((e,i)=>{e.style.background=FL[s.skewer[i]][1];e.classList.toggle("white",isWhite(s.skewer[i]));e.classList.toggle("shades",shades())});
  const r=recipe(s.skewer);
  $("bonus").textContent=s.made?`${r?r.name+"：":""}${text(bonus(),r)}`:"";
}
// いまの串の効果
function drawPreview(){
  const r=recipe(s.skewer);
  const html=s.made?`<b>${r?r.name:"名もなき串"}</b>（${text(bonus(),r)}）<div>1回 ${rate(perClick())} ／ 毎秒 ${rate(perSec())}</div>`:"味を選ぶと、すぐ串に反映されます";
  if(html!==shown)$("preview").innerHTML=shown=html;
}
function drawMaker(){
  draft.forEach((f,i)=>{
    const b=$("slots").children[i],label=document.createElement("span");
    label.textContent=`×${3-i}`;
    const face=ball(f);face.classList.toggle("shades",shades());
    b.replaceChildren(face,label);
    b.setAttribute("aria-pressed",i===slot);
    b.setAttribute("aria-label",`${POS[i]}の玉 ${FL[f][0]} 効果${3-i}倍`);
  });
  drawFlavors();drawPreview();
  $("found").textContent=`隠しレシピ ${s.found.length}/${RECIPES.length}（1つごとに全体 +${PER_RECIPE}%）`;
  $("book").replaceChildren(...RECIPES.map(r=>{
    const li=document.createElement("li"),t=document.createElement("span");
    li.append(t);
    if(!s.found.includes(r.name)){t.textContent=`？？？　ヒント：${r.hint}`;return li}
    t.textContent=`${r.name}（${r.k.map(f=>FL[f][0]).join("・")}）${text(effectOf(r.k,r),r)}`;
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
    b.hidden=f===SECRET&&b.disabled; // 手に入れるまで表示しない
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
 ["ずんだ解放","累計80万本",[8,-1,-1],total(FL[8][4])],
 ["黒みつ解放","累計200万本",[9,-1,-1],total(FL[9][4])],
 ["かぼちゃ解放","累計500万本",[10,-1,-1],total(FL[10][4])],
 ["いちご解放","累計1,200万本",[11,-1,-1],total(FL[11][4])],
 ["天下一の団子屋","累計1億本",[9,10,11],total(100000000)],
 ["銀河の団子屋","累計100億本",[11,9,10],total(10000000000)]
];
// ここから下は [名前, 説明, 味, 達成したか, 進み具合(現在値と目標)]
const goal=(name,desc,icons,now,max)=>[name,desc,icons,()=>now()>=max,()=>[now(),max]];
const owns=()=>s.own.reduce((t,n)=>t+n,0);
const got=()=>s.total, found=()=>s.found.length, golds=()=>s.gold;
FL.slice(12,SECRET).forEach((x,i)=>ACH.push(goal(`${x[0]}解放`,`累計${fmt(x[4])}本`,[i+12,-1,-1],got,x[4])));
ACH.push(
 goal("一兆本の団子屋","累計1兆本",[18,19,20],got,1e12),
 goal("一京本の団子屋","累計1京本",[21,22,23],got,1e16),
 goal("にぎわう店","施設を合計50個持つ",[3,1,3],owns,50),
 goal("団子の大商い","施設を合計300個持つ",[9,6,9],owns,300),
 goal("道具を新調","2倍の強化を1つ買う",[7,3,7],()=>s.up.length,1),
 goal("道具ぞろい","2倍の強化を全部買う",[23,7,23],()=>s.up.length,BOONS.length),
 goal("金運のはじまり","金の団子を1回つかまえる",[23,23,23],golds,1),
 goal("金運の持ち主","金の団子を25回つかまえる",[23,11,23],golds,25),
 goal("レシピ研究家","隠しレシピを10個発見",[12,1,4],found,10),
 goal("餅ため上手","どれか1つの味を3個持つ",[1,1,1],()=>Math.max(...s.stock),3)
);
const GOALS=[1,MAKE_AT,FL[3][4],FL[4][4],FL[5][4],500000,1000000,1,RECIPES.length,1,FL[6][4],FL[7][4],FL[8][4],FL[9][4],FL[10][4],FL[11][4],100000000,10000000000];
// 未達成のカードに進み具合を出す
function drawBars(){
  if($("p-ach").hidden)return;
  $("achs").querySelectorAll(".bar u").forEach(u=>{
    const i=+u.dataset.i,progress=ACH[i][4];
    const [v,max]=progress?progress():[i<7||i>9?s.total:i<9?s.found.length:+s.stock.some(n=>n>1),GOALS[i]];
    u.style.width=Math.min(100,v/max*100)+"%";
  });
}
let quiet=true,drawn=-1; // 読み込み時に達成済みの分は通知しない
const owned=f=>[0,1,2].map(i=>i<s.stock[f]?f:-1);
function icon(k){
  const e=document.createElement("span");e.className="icon";
  e.append(...k.filter(f=>f>=0).map(f=>{const i=document.createElement("i");i.style.background=f<0?"#222":FL[f][1];i.classList.toggle("white",isWhite(f));return i}));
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
  const list=FL.map((_,f)=>f).filter(f=>f!==SECRET&&open(f)&&s.stock[f]<MAX_MOCHI);
  if(!list.length)return;
  const f=list[Math.floor(Math.random()*list.length)];
  if(Math.random()>=chance(f,s.stock[f]))return;
  s.stock[f]++;
  say(`${FL[f][0]}の餅が出た！（所持 ${s.stock[f]}個）`);
  const e=row("div",[,,owned(f)],`${FL[f][0]}の餅をゲット`,`所持 ${s.stock[f]}個`);
  $("toast").append(e);setTimeout(()=>e.remove(),4500);
  drawMaker();save();
  drawn=-1; // 実績の餅の絵を描き直す
}
// 金の団子: ときどき現れ、消える前に押すとボーナス
const GOLD_SHOW=12000; // 画面に出ている時間（ミリ秒）
const wait=(min,max)=>Date.now()+(min+Math.random()*(max-min))*1000;
let nextGold=wait(45,90),goldUntil=0;
function hideGold(){$("gold").hidden=true;goldUntil=0;nextGold=wait(60,180)}
function resetGold(){buff=null;$("buff").hidden=true;hideGold()}
function tickGold(){
  const now=Date.now();
  if(goldUntil){if(now>=goldUntil)hideGold()}
  else if(now>=nextGold&&!document.hidden){
    const g=$("gold");g.hidden=false;goldUntil=now+GOLD_SHOW;
    g.style.left=10+Math.random()*Math.max(0,innerWidth-80)+"px";
    g.style.top=60+Math.random()*Math.max(0,innerHeight-200)+"px";
  }
  if(buff&&now>=buff.until)buff=null;
  $("buff").hidden=!buff;
  if(buff)$("buff").textContent=`${buff.label} 残り${Math.ceil((buff.until-now)/1000)}秒`;
}
function takeGold(){
  if(!goldUntil)return;
  hideGold();buff=null; // 効果は重ねず、新しいものに置き換える
  s.gold++;
  const kinds=["click","gift"];
  if(perSec()>0)kinds.push("auto");
  const kind=kinds[Math.floor(Math.random()*kinds.length)];
  let title,sub;
  if(kind==="gift"){
    const v=Math.floor(Math.max(30,perSec()*600+perClick()*30));
    earn(v);title="大入り袋";sub=`団子 +${fmt(v)}本`;
  }else{
    const [x,sec,label]=kind==="auto"?[7,30,"自動生産7倍"]:[20,15,"クリック20倍"];
    buff={kind,x,label,until:Date.now()+sec*1000};title=label;sub=`${sec}秒間`;
  }
  const e=row("div",[,,[0,0,0]],title,sub);
  e.querySelectorAll(".icon i").forEach(i=>i.style.background="#ffd84d");
  $("toast").append(e);setTimeout(()=>e.remove(),4500);
  tickGold();render();save();
}
$("gold").onclick=takeGold;
// gives を持つレシピの串のまま1000回焼くと、隠しの味の gives 個目が手に入る
function countSecret(){
  const r=s.made&&recipe(s.skewer),n=r&&r.gives;
  if(!n||s.stock[SECRET]!==n-1)return;
  const key=n===1?"secret":"secret"+n;
  if(++s[key]<SECRET_CLICKS)return;
  s.stock[SECRET]=n;
  say(`${FL[SECRET][0]}の餅が出た！（所持 ${n}個）`);
  const e=row("div",[,,owned(SECRET)],`${FL[SECRET][0]}の餅をゲット`,`所持 ${n}個`);
  $("toast").append(e);setTimeout(()=>e.remove(),4500);
  drawMaker();save();
  drawn=-1;
}
$("dango").onclick=()=>{earn(perClick());countSecret();drop();render()};
$("save").onclick=()=>save(true);
let last=Date.now();
setInterval(()=>{const now=Date.now();earn(perSec()*(now-last)/1000);last=now;tickGold();render()},100);
setInterval(save,3000);
// 共有: 串の見た目を画像にする。味の見た目（CSSの指定）をcanvasに塗り直す
function fillFlavor(g,css,x,y,r){
  const k=r/48,box=[x-r,y-r,r*2,r*2];
  let m;
  if((m=css.match(/^radial-gradient\((#\w+) ([\d.]+)px.*?\/(\d+)px \d+px,(#\w+)$/))){ // 粒
    const [,dot,size,step,base]=m,t=step*k;
    g.fillStyle=base;g.fillRect(...box);g.fillStyle=dot;
    for(let py=y-r+t/2;py<y+r+t;py+=t)for(let px=x-r+t/2;px<x+r+t;px+=t){g.beginPath();g.arc(px,py,size*k,0,7);g.fill()}
  }else if(css.startsWith("repeating")){ // 斜めのしま
    const [a,b]=css.match(/#\w+/g);
    g.fillStyle=a;g.fillRect(...box);
    g.save();g.translate(x,y);g.rotate(Math.PI/4);g.fillStyle=b;
    for(let p=-r*2;p<r*2;p+=9*k)g.fillRect(-r*2,p,r*4,3*k);
    g.restore();
  }else if(css.startsWith("linear")){
    const parts=css.slice(16,-1).split(",");
    const a=(parts[0].endsWith("deg")?parseFloat(parts.shift()):180)*Math.PI/180;
    const dx=Math.sin(a),dy=-Math.cos(a),h=r*(Math.abs(dx)+Math.abs(dy));
    const grad=g.createLinearGradient(x-dx*h,y-dy*h,x+dx*h,y+dy*h);
    parts.forEach((p,i)=>{
      const [color,...at]=p.trim().split(" ");
      (at.length?at:[i/(parts.length-1)*100+"%"]).forEach(v=>grad.addColorStop(parseFloat(v)/100,color));
    });
    g.fillStyle=grad;g.fillRect(...box);
  }else{g.fillStyle=css;g.fillRect(...box)}
}
function drawBall(g,f,x,y,r){
  const white=isWhite(f);
  const circle=(cx,cy)=>{g.moveTo(cx+r,cy);g.arc(cx,cy,r,0,Math.PI*2)};
  g.save();g.beginPath();circle(x,y);g.clip();
  fillFlavor(g,FL[f][1],x,y,r);
  if(!white){ // 真っ白な玉には影を付けない
    g.beginPath();g.rect(x-r,y-r,r*2,r*2);circle(x-r*.2,y-r*.2);
    g.clip("evenodd");g.fillStyle="#0002";g.fillRect(x-r,y-r,r*2,r*2);
  }
  g.restore();
  g.beginPath();circle(x,y);g.lineWidth=8;g.strokeStyle="#4a2b2f";g.stroke();
}
function shareInfo(){
  const r=s.made&&recipe(s.skewer);
  const one=s.white&&s.skewer.every(f=>f===SECRET); // 3玉ともなら名前は1つだけ
  return {name:s.made?(r?r.name:"名もなき串"):"三色団子",flavors:one?FL[SECRET][0]:s.skewer.map(f=>FL[f][0]).join("・"),total:fmt(s.total)+"本"};
}
function drawCard({name,flavors,total}){
  const g=$("card").getContext("2d"),font=getComputedStyle(document.body).fontFamily;
  const bg=g.createLinearGradient(0,0,0,675);bg.addColorStop(0,"#232a4a");bg.addColorStop(1,"#141830");
  g.fillStyle=bg;g.fillRect(0,0,1200,675);
  g.fillStyle="#fffdf8";g.beginPath();g.roundRect?g.roundRect(40,40,1120,595,40):g.rect(40,40,1120,595);g.fill();
  const cat=shades(),cy=i=>(cat?172:160)+i*155;
  g.fillStyle="#c59a63";g.fillRect(268,440,24,160);
  [2,1,0].forEach(i=>{
    drawBall(g,s.skewer[i],280,cy(i),90);
    if(!cat)return;
    g.save();g.translate(190,cy(i)-90);g.scale(1.8,1.8);g.lineJoin=g.lineCap="round";
    (i===2?[...CAT_TAIL,...CAT_FACE]:i===0?[...CAT_EARS,...CAT_FACE]:CAT_FACE).forEach(([d,fill,line,w])=>{
      const path=new Path2D(d);
      if(fill){g.fillStyle=fill;g.fill(path)}
      if(line){g.strokeStyle=line;g.lineWidth=w;g.stroke(path)}
    });
    g.restore();
  });
  g.textAlign="center";
  const line=(t,y,size,color)=>{g.fillStyle=color;g.font=`700 ${size}px ${font}`;g.fillText(t,775,y,680)};
  line("団子クリッカー",150,40,"#7a5a5c");
  line(name,290,88,"#c93e66");
  line(flavors,370,40,"#4a2b2f");
  line(`これまでに焼いた団子 ${total}`,500,40,"#4a2b2f");
}
let picture=null;
function openShare(){
  if(!s.white&&s.made&&recipe(s.skewer)===CAT){
    s.white=true;applyWhite();save();$("near").textContent="";
    paint();drawMaker();drawn=-1;render();
  }
  const info=shareInfo();
  drawCard(info);
  const url=/^https?:/.test(location.protocol)?"\n"+location.href:"";
  const text=`「${info.name}」（${info.flavors}）を焼きました！\nこれまでに${info.total} #団子クリッカー${url}`;
  $("post").href="https://x.com/intent/post?text="+encodeURIComponent(text);
  $("dl").href=$("card").toDataURL("image/png");
  picture=null;$("send").hidden=true;
  // 端末の共有機能で画像を送れる場合だけ、ボタンを出す
  $("card").toBlob(blob=>{
    if(!blob)return;
    const data={files:[new File([blob],"dango.png",{type:"image/png"})],text};
    if(navigator.canShare&&navigator.canShare(data)){picture=data;$("send").hidden=false}
  });
  $("share").showModal();
}
document.querySelectorAll(".share-btn").forEach(b=>b.onclick=openShare);
$("send").onclick=()=>{if(picture)navigator.share(picture).catch(()=>{})};
$("close").onclick=()=>$("share").close();
const MSGS=['本当に最初からやり直しますか?','本当に? 保存データも消えます'];
const LABELS=['はい','はい、消します'];
let step=0,timer;
function cancelReset(){clearTimeout(timer);step=0;$("reset").textContent="最初から";$("warn").textContent=""}
$("reset").onclick=()=>{
  if(step<MSGS.length){
    $("warn").textContent=MSGS[step];$("reset").textContent=LABELS[step];step++;
    clearTimeout(timer);timer=setTimeout(cancelReset,4000);return;
  }
  cancelReset();resetGold();$("toast").replaceChildren();s=fresh();applyWhite();draft=[...s.skewer];slot=0;known=null;$("near").textContent="";save();showTab("shop");paint();drawMaker();render();
  $("msg").textContent="団子を押して焼こう";
};
paint();drawMaker();render();
