'use strict';
/* ════════════════════════════════════════════════════════════
     THE RESONANCE OF QUESTIONS — 이지유
     ※ 수정해야 할 곳은 아래 CONFIG 한 곳입니다.
     ════════════════════════════════════════════════════════════ */
const CONFIG={
    ORIGINAL_URL:'https://question-resonance.vercel.app/',   // 실제 질문 입력 작품 사이트
    THEME_SONG:{title:'가장 눈부신 파도',artist:'Jiyu Lee · Theme Song',src:'theme.mp3'},
    YOUTUBE:[          // ← 유튜브 곡을 미리 넣고 싶다면 {id:'영상ID',title:'곡 제목',artist:'가수'} 형태로 추가
      // {id:'dQw4w9WgXcQ',title:'곡 제목',artist:'아티스트'},
    ]
};
const LETTER=["<div class=\"letter-heading\"><small>작가의 메모</small><h2>A NOTE ON THE WILL TO SHINE</h2></div>\n<p>나는 카뮈의 사유에 전적으로 동의하지는 않는다. 그렇다고 그의 생각을 부정하는 것도 아니다. 부조리를 마주하고, 그럼에도 살아가며, 다시 무언가를 창조해 내는 그 사이클에는 동의한다. 다만 내가 생각하는 인간의 삶에는 조금 다른 지점이 있다.</p>\n<p>우리는 현재를 살아가지만, 언제나 현재만을 바라보며 살지는 않는다. 시선은 자꾸만 미래로 향한다. 아직 오지 않은 날을 상상하고, 일어나지 않은 일을 걱정하고, 언젠가 마주하게 될 상황을 예측한다. 어쩌면 우리가 끊임없이 질문하는 이유도 여기에 있을 것이다. 미래를 알고 싶어서, 미래에 대비하고 싶어서, 혹은 알 수 없는 미래가 두려워서. 우리는 아직 도착하지도 않은 시간에 마음을 빼앗긴 채 오늘을 살아간다.</p>\n<p>그렇게 미래를 생각하는 일은 때로 현재를 소홀하게 만든다. 오늘의 햇빛을 보지 못하고, 지금 곁에 있는 사람을 놓치고, 아직 일어나지 않은 일에 오늘의 에너지를 전부 써버리기도 한다. 물론 그런 태도는 고쳐야 한다고 생각한다. 하지만 미래를 생각하는 일 자체가 잘못된 것이라고는 생각하지 않는다. 오히려 그것은 인간이 삶을 포기하지 않기 위해 사용하는 하나의 방식일지도 모른다.</p>", "<p>나는 푸른모르포나비(Blue Morpho)를 좋아한다. 날개 윗면에 영롱하게 번지는 금속성 푸른빛은 색소가 아니라 미세한 날개 비늘의 구조가 빛을 반사하면서 만들어진다. 살아 있는 보석이라는 표현이 어울리는 존재다. 애벌레의 시간을 지나 나비가 된 뒤, 아주 짧은 생을 살아가며 숲속에 눈부신 푸른빛을 드러낸다. 그리고 언젠가 조용히 생을 마감한다.</p>\n<p>빗해파리(Comb Jelly)도 있다. 연약하고 투명한 몸으로 바닷속을 유영하며 빛을 만들어 낸다. 빗처럼 늘어선 섬모를 따라 무지갯빛이 번지고, 물살에 몸을 맡긴 채 살아간다. 그 존재 역시 영원하지 않다. 수명이 다하거나 거친 물살을 만나면 바닷속으로 사라진다.</p>\n<p>나는 이들이 오직 빛을 내기 위해 태어났다고 생각하지 않는다. 그들의 생이 빛을 내는 것만을 목적으로 존재한다고 말하고 싶지도 않다. 다만 그들이 빛을 낼 수 있다는 사실이 좋다. 어쩌면 그것은 일종의 오기일지도 모른다. 삶을 쉽게 포기하고 싶지 않은 마음. 태어났으므로 주어진 생의 끝까지 나아가려는 마음. 자신이 어디로 향하는지 알지 못하더라도 일단 헤엄치고, 날갯짓하고, 살아가는 일. 나는 그 안에서 어떤 종류의 의지를 본다.</p>", "<p>인간은 나약하다. 동시에 가장 강인할 수 있는 존재이기도 하다. 그런데 그 강인함과 나약함은 때때로 같은 곳에서 비롯된다. 의지에 따라 무엇이든 해낼 수 있을 것 같다가도, 바로 그 의지 때문에 스스로를 무너뜨리기도 한다.</p>\n<p>나만 해도 그렇다. 의지박약이라는 말을 꽤 오래 나 자신에게 붙여 왔다. 무력하게 미래를 걱정하고, 끊임없이 고뇌하다가, 정작 오늘 하루를 제대로 살아내지 못한 채 지쳐 잠드는 사람. 무언가를 시작하기도 전에 수많은 가능성을 계산하고, 그 가능성들에 압도되어 아무것도 하지 못하는 사람. 미래를 준비하려던 마음이 어느새 미래에 붙잡혀 버리는 것이다.</p>\n<p>가끔은 별의 궤도에서 이탈하고 싶다.</p>\n<p>다른 사람들과 똑같이 살아가고 싶지 않다. 특별해지고 싶고, 성공하고 싶고, 나만의 빛을 갖고 싶다. 내가 왜 존재하는지, 무엇을 위해 살아가는지, 어떤 모습으로 세상에 남을 수 있을지 생각한다. 내가 빛이 될 수 있는 길을 찾고 싶다. 그것은 어쩌면 대단히 이기적인 욕망일 수도 있고, 끝없는 미래 걱정의 다른 이름일 수도 있다. 그러나 내게는 오기이자 동기이기도 하다.</p>", "<p>정해진 궤도를 따라가는 일은 잘못이 아니다. 아직 원 안에 머무르는 것도, 다른 존재들과 같은 방향으로 흘러가는 것도 잘못이 아니다. 누구나 자신만의 속도가 있고, 이탈할 준비가 되지 않은 시간도 있을 테니까. 다만 나는 그 자리에 머무르는 나 자신을 나약하다고 느낄 때가 많다. 내게 제자리라는 것은 때때로 나약함의 현현처럼 보인다.</p>\n<p>나는 나 자신에게 엄격한 사람이다. 그래서 기대만큼 해내지 못했을 때 실망도 크다. 특별한 빛을 발하지 못하고 있다는 생각이 들면 초조해진다. 남들보다 뒤처지는 것이 두렵다기보다, 내가 가진 가능성을 끝내 꺼내 보지도 못한 채 생을 마감할까 봐 두렵다. 아무것도 하지 않은 채 흘러가 버린 시간들을 생각하면 견디기 어렵다.</p>\n<p>그렇지만 이제는 조금 다른 생각을 해본다.</p>\n<p>카뮈의 말처럼 현재에 집중해야 한다. 아직 오지 않은 미래에 오늘을 전부 내어주어서는 안 된다. 현재에 단단히 붙들려 있어야 한다. 지금의 나를 돌보고, 지금 할 수 있는 일을 하고, 지금의 감각을 잃지 않아야 한다. 그래야 과도한 걱정에 잠식되지 않을 수 있다.</p>", "<p>나는 그것이 미래를 포기하는 일이라고 생각하지 않는다. 오히려 현재에 머무르는 일은 미래로 나아가기 위한 준비일 수 있다. 스스로에게 적당한 연료를 공급하는 일. 너무 일찍 자신을 태워버리지 않는 일. 언젠가 별의 궤도에서 이탈하고, 스스로 하나의 별이 되기 위해 필요한 힘을 조금씩 축적하는 일.</p>\n<p>언제든 궤도를 벗어나도 좋다. 아직 벗어나지 못했다면 준비가 되지 않은 것일 수도 있고, 여전히 그 원 안에서 자신만의 시간을 보내고 있는 것일 수도 있다. 나는 그것을 무조건 잘못이라고 말하고 싶지 않다. 다만 언젠가 자신이 원하는 방향으로 나아갈 수 있기를 바란다.</p>\n<p>나는 아직 그 방법을 고민하고 있는 한 인간이다. 내가 말하는 것들이 모두 옳다고 생각하지도 않는다. 어쩌면 이 모든 생각은 나 자신을 설득하기 위해 만들어 낸 궤변일지도 모른다. 그럼에도 계속 생각한다. 질문하고, 의심하고, 예측하고, 다시 오늘로 돌아온다.</p>", "<p>그리고 나는 빗해파리와 푸른모르포나비 같은 존재들을 응원하고 싶다.</p>\n<p>자신의 생을 살아내며 저마다의 빛을 내는 존재들. 누군가에게 보여주기 위해서가 아니라, 살아가는 과정에서 저마다의 방식으로 빛을 만들어 내는 존재들. 그 빛이 얼마나 오래 지속되는지는 중요하지 않을지도 모른다. 짧은 생이라도, 영원히 기억되지 않더라도, 한때 분명히 빛났다는 사실은 사라지지 않을 테니까.</p>\n<p>언젠가 모든 것이 끝나고, 내가 가진 것을 전부 태워버린 뒤, 더는 무엇이 되어야 한다는 생각도, 어디로 나아가야 한다는 걱정도 남지 않았을 때가 오기를 바란다. 그때는 비로소 편하게 그 자리에 누워 웃고 싶다.</p>\n<p>아직은 그러기 어렵다. 아직은 조금 더 욕심내고 싶고, 조금 더 질문하고 싶고, 아직 가보지 못한 곳으로 나아가고 싶다.</p>", "<p>어쩌면 우리는 답을 얻기 위해서만 질문하는 것이 아닐 것이다. 질문을 계속하는 동안만큼은 아직 무언가를 포기하지 않았다는 사실을 확인하고 싶은 것인지도 모른다.</p>\n<blockquote class=\"letter-quote\">세계는 대답하지 않지만,<br>우리는 계속 질문한다.</blockquote>\n<p>그리고 나는, 그 질문을 계속하는 사람들을 응원한다.</p>\n<div class=\"letter-sign\">JIYU LEE<br>이지유 李祉侑</div>"];

/* ───────── 유틸 ───────── */
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const TAU=Math.PI*2,rnd=(a,b)=>a+Math.random()*(b-a),clamp=(v,a=0,b=1)=>Math.min(b,Math.max(a,v)),lerp=(a,b,t)=>a+(b-a)*t;
const eio=t=>t<.5?4*t*t*t:1-Math.pow(-2*t+2,3)/2,eout=t=>1-Math.pow(1-t,3);
const mul=a=>()=>{a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
const gateArtwork=new Image();gateArtwork.src='world-illustration.webp';
const parkIllustration=new Image();parkIllustration.src='world-background.webp';
function isCompactPhoneLandscape(){
  const uaMobile=/Android|iPhone|iPad|iPod|Mobile|Windows Phone/i.test(navigator.userAgent||'');
  const touchDevice=(navigator.maxTouchPoints||0)>0 || !!window.matchMedia?.('(pointer: coarse)').matches;
  return W>H && H<=600 && W<=1100 && (uaMobile || touchDevice);
}
let worldSceneActive=false;
const ferrisArtwork=new Image();ferrisArtwork.src='ferris-wheel-original.png';
const birdArtwork=new Image();birdArtwork.src='white-bird-original.png';
const walkerFiles=['walker-01.png','walker-02.png','walker-03.png','walker-04.png','walker-05.png','walker-06.png','walker-07.png'];
function rr(c,x,y,w,h,r){c.beginPath();c.moveTo(x+r,y);c.arcTo(x+w,y,x+w,y+h,r);c.arcTo(x+w,y+h,x,y+h,r);c.arcTo(x,y+h,x,y,r);c.arcTo(x,y,x+w,y,r);c.closePath()}
function hashStr(s){let h=2166136261;for(const ch of s){h^=ch.charCodeAt(0);h=Math.imul(h,16777619)}return h>>>0}

/* ───────── 월드 설정 ───────── */
const WORLD_W=1672,WORLD_H=941,HORIZON=638;
const ST=[
   {id:'artist', x:700, ty:620,tz:1.22,ko:'작가',en:'The Artist',g:'❖',ly:575,hit:[700,620,125]},
   {id:'letter', x:1380,ty:560,tz:1.28,ko:'작가의 편지',en:'The Letter',g:'✉',ly:500,hit:[1380,560,140]},
   {id:'work',   x:835, ty:585,tz:1.18,ko:'작품 소개',en:'The Work',g:'◈',ly:535,hit:[835,585,145]},
   {id:'philo',  x:1067,ty:323,tz:1.30,ko:'철학',en:'Philosophy',g:'☽',ly:145,hit:[1067,323,175]},
   {id:'making', x:830, ty:735,tz:1.15,ko:'제작 과정',en:'The Making',g:'⟡',ly:685,hit:[830,735,150]},
   {id:'journey',x:1480,ty:570,tz:1.2,ko:'관람의 여정',en:'The Journey',g:'✦',ly:475,hit:[1480,570,150]},
   {id:'echo',   x:845, ty:825,tz:1.15,ko:'잔향의 호수',en:'The Echo',g:'◌',ly:790,hit:[845,825,165]}
];
const GATE_CAM={x:836,y:470,z:1};
const LAMP={x:1425,top:520};
const WHEEL={x:1067,y:323,R:177},CAR={x:1480,rx:145,ry:68};

/* ───────── 캔버스 ───────── */
const cv=$('#world'),cx=cv.getContext('2d'),sc=document.createElement('canvas'),sx=sc.getContext('2d');
const b1=document.createElement('canvas'),b1x=b1.getContext('2d'),b2=document.createElement('canvas'),b2x=b2.getContext('2d');
let W=1,H=1,DPR=1,S=1,t=0,boost=1,energy=0,mouse={x:.5,y:.5,px:0,py:0};
const cam={x:GATE_CAM.x,y:GATE_CAM.y,z:1},camT={x:GATE_CAM.x,y:GATE_CAM.y,z:1};
let mode='gate',tw=null,lastInteract=0,hotId=null,hotHorse=-1,camK=2.2;
function resize(){DPR=Math.min(devicePixelRatio||1,2);W=innerWidth;H=innerHeight;for(const c of[cv,sc]){c.width=W*DPR|0;c.height=H*DPR|0}cv.style.width=W+'px';cv.style.height=H+'px';b1.width=Math.max(8,W/5|0);b1.height=Math.max(8,H/5|0);b2.width=Math.max(4,W/14|0);b2.height=Math.max(4,H/14|0);if(typeof mode!=='undefined'&&mode==='gate'){cam.x=camT.x=(W/H<1.1?420:836);}}
addEventListener('resize',resize);resize();
const camOff={x:0,y:0};
const sX=(wx,p=1)=>W/2+(wx-(cam.x+camOff.x)*p)*S,sY=wy=>H/2+(wy-(cam.y+camOff.y))*S;

/* ───────── 정적 데이터(시드 고정) ───────── */
const R=mul(7);
const stars=Array.from({length:520},()=>({x:R()*(WORLD_W*.03+2600),y:R()*720,r:.4+R()*1.5,tw:R()*TAU,sp:.5+R()*2,big:R()<.06}));
const farSpires=Array.from({length:70},(_,i)=>({x:i*78+R()*40-200,h:220+R()*520,w:12+R()*22,a:.18+R()*.22,lit:R()<.35}));
const midBays=[];for(let i=0;i<30;i++)midBays.push({x:i*340+R()*20,w:250+R()*60,h:190+R()*80,dome:i%6===3,tall:i%4===1});
const midSpires=Array.from({length:44},(_,i)=>({x:i*134+R()*60-300,h:260+R()*520,w:15+R()*24,a:.34+R()*.3}));
const lamps=[300,880,1420,2100,2700,3340,3980,4600,4760,5500,5950].map(x=>({x,ph:R()*TAU}));
const orbs=[
 {x:72,y:742,r:48},{x:480,y:895,r:28},{x:1360,y:790,r:35},
 {x:1555,y:150,r:22},{x:1175,y:820,r:28},{x:560,y:730,r:22}
].map(o=>({...o,p:0,q:null}));
const ORB_Q=['끝은 정말 끝일까?','나는 어디에서 왔을까?','지금 이 순간도 지나가는 걸까?','누가 내 질문을 듣고 있을까?','…','답이 없어도, 괜찮을까?','내일의 나는 오늘의 질문을 기억할까?'];
const PPL_Q=['나는 왜 살아가는 걸까?','나는 정말 행복한 걸까?','모든 것은 결국 사라지는 걸까?','…','답은 어디에 있을까?','저 불빛은 누가 켰을까?','오늘도 같은 질문을 하고 있네','이 길은 어디로 이어질까?','내가 원하는 건 뭘까?','왜 끝없이 바라는 걸까?'];
const walkerSpecs=[
 {x:505,y:710,w:39,h:95,amp:9.0,speed:.58,phase:.2,src:walkerFiles[0]},
 {x:535,y:719,w:30,h:86,amp:7.0,speed:.54,phase:2.0,src:walkerFiles[1]},
 {x:688,y:741,w:26,h:64,amp:11.0,speed:.76,phase:1.1,src:walkerFiles[2]},
 {x:718,y:743,w:27,h:62,amp:10.0,speed:.70,phase:2.7,src:walkerFiles[3]},
 {x:759,y:697,w:32,h:108,amp:8.0,speed:.48,phase:4.1,src:walkerFiles[4]},
 {x:870,y:711,w:50,h:94,amp:12.0,speed:.42,phase:3.0,src:walkerFiles[5]},
 {x:984,y:721,w:32,h:84,amp:10.0,speed:.62,phase:5.1,src:walkerFiles[6]}
];
const people=walkerSpecs.map((spec,i)=>{
 const img=new Image();img.src=spec.src;
 return {...spec,img,xBase:spec.x,yBase:spec.y,x:spec.x,y:spec.y,sp:spec.speed,ph:spec.phase,pause:0,say:0};
});
const motes=Array.from({length:150},()=>({u:R(),v:R(),d:.4+R()*1.3,s:.5+R()*2.2,sp:.002+R()*.01,ph:R()*TAU}));
const fogs=Array.from({length:9},(_,i)=>({u:R(),y:HORIZON-60+R()*90,w:700+R()*900,a:.05+R()*.07,sp:.004+R()*.01}));
const shoot=[];const ripples=[];const sparks=[];

/* ───────── 장면: 하늘 ───────── */
function sky(c){
    c.setTransform(1,0,0,1,0,0);
    const hy=sY(HORIZON)*DPR;
    // The detailed illustrated panorama remains underneath. This canvas adds only
    // moving nebulae, stars and the individually animated park objects above it.
    c.globalCompositeOperation='lighter';
    const neb=[[.2,.25,.6,'60,70,170',.055],[.78,.3,.5,'110,70,170',.045],[.5,.55,.7,'40,90,160',.05],[.9,.12,.4,'80,60,190',.04]];
    for(const[nx,ny,nr,col,al]of neb){const x=((nx*W-cam.x*S*.03+Math.sin(t*.03+nx*9)*40)%(W*1.4)+W*1.4)%(W*1.4)-W*.2,y=ny*hy/DPR,r=nr*Math.max(W,H)*.6;
      const rg=c.createRadialGradient(x*DPR,y*DPR,0,x*DPR,y*DPR,r*DPR);rg.addColorStop(0,`rgba(${col},${al})`);rg.addColorStop(1,`rgba(${col},0)`);c.fillStyle=rg;c.fillRect(0,0,sc.width,sc.height)}
    // 오로라 리본
    for(let k=0;k<3;k++){c.beginPath();const y0=hy*(.18+k*.16);c.moveTo(0,y0);for(let x=0;x<=sc.width;x+=40*DPR)c.lineTo(x,y0+Math.sin(x/(260*DPR)+t*.22+k*2)*38*DPR+Math.sin(x/(90*DPR)-t*.4)*10*DPR);
      for(let x=sc.width;x>=0;x-=40*DPR)c.lineTo(x,y0+90*DPR+Math.sin(x/(300*DPR)+t*.18+k)*50*DPR);c.closePath();
      const ag=c.createLinearGradient(0,y0,0,y0+130*DPR);ag.addColorStop(0,'rgba(120,150,255,0)');ag.addColorStop(.5,`rgba(${k?'170,130,255':'110,170,255'},.035)`);ag.addColorStop(1,'rgba(120,150,255,0)');c.fillStyle=ag;c.fill()}
    c.globalCompositeOperation='source-over';
    // 별
    c.setTransform(DPR,0,0,DPR,0,0);
    for(const s of stars){const x=((s.x*1-cam.x*.03)*S*.6+W*.5)%(W+40);const px=(x+W+40)%(W+40)-20,py=s.y*S*.9+(sY(0)<0?0:0);if(py>sY(HORIZON))continue;
      const a=.35+.65*Math.abs(Math.sin(t*s.sp+s.tw));c.fillStyle=`rgba(225,232,255,${a*(s.big?1:.7)})`;c.beginPath();c.arc(px,py,s.r*(s.big?1.6:1)*Math.max(.7,S),0,TAU);c.fill();
      if(s.big){c.strokeStyle=`rgba(255,255,255,${a*.6})`;c.lineWidth=.8;c.beginPath();c.moveTo(px-7,py);c.lineTo(px+7,py);c.moveTo(px,py-7);c.lineTo(px,py+7);c.stroke()}}
    // Keep the starfield open so the illustrated nebula remains visible; no opaque planet disc is drawn here.
}
/* ───────── 장면: 건축 ───────── */
function spire(c,x,base,h,w,a,lit){
    const g=c.createLinearGradient(x,base-h,x,base);g.addColorStop(0,`rgba(205,215,255,${a*.9})`);g.addColorStop(.5,`rgba(100,115,210,${a*.45})`);g.addColorStop(1,`rgba(30,36,100,${a*.3})`);
    c.fillStyle=g;c.beginPath();c.moveTo(x-w,base);c.lineTo(x-w*.8,base-h*.55);c.lineTo(x-w*.2,base-h*.82);c.lineTo(x,base-h);c.lineTo(x+w*.2,base-h*.82);c.lineTo(x+w*.8,base-h*.55);c.lineTo(x+w,base);c.closePath();c.fill();
    c.strokeStyle=`rgba(225,232,255,${Math.min(1,a*1.4)})`;c.lineWidth=1.2;c.stroke();
    c.beginPath();c.moveTo(x,base-h);c.lineTo(x-w*.3,base);c.moveTo(x,base-h);c.lineTo(x+w*.35,base);c.moveTo(x-w*.8,base-h*.55);c.lineTo(x+w*.8,base-h*.55);c.moveTo(x-w*.5,base-h*.32);c.lineTo(x+w*.5,base-h*.32);c.strokeStyle=`rgba(225,232,255,${a*.55})`;c.lineWidth=.8;c.stroke();
    if(lit){c.fillStyle=`rgba(255,238,200,${a*1.3*(.6+.4*Math.sin(t*1.3+x))})`;rr(c,x-w*.12,base-h*.46,w*.24,h*.06,2);c.fill()}
}
function arcade(c,x,bw,base,ph,a,glow,dome){
    const r=bw/2,top=base-ph;
    const g=c.createLinearGradient(0,top-r,0,base);g.addColorStop(0,`rgba(${glow},0)`);g.addColorStop(1,`rgba(${glow},${a*.7})`);
    c.fillStyle=g;c.beginPath();c.moveTo(x-r+5,base);c.lineTo(x-r+5,top);c.arc(x,top,r-5,Math.PI,0);c.lineTo(x+r-5,base);c.closePath();c.fill();
    c.strokeStyle=`rgba(220,228,255,${a})`;c.lineWidth=2.4;c.beginPath();c.moveTo(x-r,base);c.lineTo(x-r,top);c.arc(x,top,r,Math.PI,0);c.lineTo(x+r,base);c.stroke();
    c.lineWidth=1;c.strokeStyle=`rgba(220,228,255,${a*.6})`;c.beginPath();c.arc(x,top,r-12,Math.PI,0);c.moveTo(x,top-r+12);c.lineTo(x,top);for(let k=1;k<4;k++){const an=Math.PI+k*Math.PI/4;c.moveTo(x,top);c.lineTo(x+Math.cos(an)*(r-12),top+Math.sin(an)*(r-12))}c.stroke();
    c.beginPath();c.moveTo(x-r-14,top-r-6);c.lineTo(x+r+14,top-r-6);c.moveTo(x-r-14,top-r-12);c.lineTo(x+r+14,top-r-12);c.lineWidth=1.4;c.strokeStyle=`rgba(220,228,255,${a*.8})`;c.stroke();
    if(dome){c.fillStyle=`rgba(255,236,200,${a*.18})`;c.beginPath();c.ellipse(x,top-r-12,r*.9,r*.7,0,Math.PI,0);c.fill();c.strokeStyle=`rgba(235,240,255,${a})`;c.lineWidth=1.6;c.stroke();spire(c,x,top-r-12-r*.65,r*.9,r*.07,a,false)}
}
function farLayer(c){
    const p=.12;c.setTransform(DPR*S,0,0,DPR*S,DPR*(W/2-cam.x*p*S),DPR*(H/2-(cam.y+camOff.y)*S));
    const grd=c.createLinearGradient(0,HORIZON-380,0,HORIZON+10);grd.addColorStop(0,'rgba(60,70,170,0)');grd.addColorStop(1,'rgba(110,100,210,.28)');c.fillStyle=grd;c.fillRect(-500,HORIZON-380,WORLD_W*p+6000,400);
    for(const s of farSpires)spire(c,s.x*1.0,HORIZON+4,s.h*.78,s.w*.8,s.a,s.lit);
}
function midLayer(c){
    const p=.45;c.setTransform(DPR*S,0,0,DPR*S,DPR*(W/2-(cam.x+camOff.x)*p*S),DPR*(H/2-(cam.y+camOff.y)*S));
    const off=-200;
    for(const s of midSpires)spire(c,s.x+off,HORIZON+6,s.h*.72,s.w,s.a*.62,s.x%3<1);
    for(const b of midBays)arcade(c,b.x+off,b.w,HORIZON+8,b.h*(b.tall?1.5:1),.5,b.dome?'255,226,176':'150,165,255',b.dome);
    // 다리 곡선
    c.strokeStyle='rgba(200,212,255,.32)';c.lineWidth=2;for(let i=0;i<12;i++){const x=i*520+off;c.beginPath();c.moveTo(x,HORIZON-120);c.quadraticCurveTo(x+260,HORIZON-230,x+520,HORIZON-120);c.stroke()}
}
/* ───────── 장면: 메인 레이어(탐험 구역) ───────── */
function lampPost(c,x,top,hot,ph,big){
    const s=big?1.3:1,h=700-top;
    c.strokeStyle='rgba(225,232,255,.85)';c.lineWidth=3*s;c.lineCap='round';
    c.beginPath();c.moveTo(x,HORIZON);c.lineTo(x,top+34);c.stroke();
    c.lineWidth=1.4;c.beginPath();c.moveTo(x-9,HORIZON);c.quadraticCurveTo(x,HORIZON-30,x+9,HORIZON);c.moveTo(x-12,top+60);c.quadraticCurveTo(x-30,top+60,x-28,top+84);c.moveTo(x+12,top+60);c.quadraticCurveTo(x+30,top+60,x+28,top+84);c.stroke();
    const fl=.8+.2*Math.sin(t*3+ph)+energy*.4;
    const gg=c.createRadialGradient(x,top,0,x,top,150*s*(hot?1.4:1));gg.addColorStop(0,`rgba(255,240,205,${.55*fl})`);gg.addColorStop(.3,`rgba(190,200,255,${.2*fl})`);gg.addColorStop(1,'rgba(150,170,255,0)');
    c.globalCompositeOperation='lighter';c.fillStyle=gg;c.fillRect(x-170*s,top-170*s,340*s,340*s);
    const cone=c.createLinearGradient(0,top,0,HORIZON);cone.addColorStop(0,`rgba(255,235,200,${.12*fl})`);cone.addColorStop(1,'rgba(255,235,200,0)');c.fillStyle=cone;c.beginPath();c.moveTo(x-10,top+20);c.lineTo(x+10,top+20);c.lineTo(x+h*.26,HORIZON);c.lineTo(x-h*.26,HORIZON);c.closePath();c.fill();c.globalCompositeOperation='source-over';
    c.fillStyle='rgba(30,34,90,.55)';c.strokeStyle='rgba(235,240,255,.95)';c.lineWidth=1.8;
    c.beginPath();c.moveTo(x-13*s,top+32);c.lineTo(x-17*s,top-6);c.lineTo(x,top-30*s);c.lineTo(x+17*s,top-6);c.lineTo(x+13*s,top+32);c.closePath();c.fill();c.stroke();
    c.fillStyle=`rgba(255,244,214,${.85*fl})`;c.beginPath();c.ellipse(x,top+4,7*s,14*s,0,0,TAU);c.fill();
    c.beginPath();c.arc(x,top-34*s,3.5,0,TAU);c.fillStyle='#fff';c.fill();
}
function gateArch(c,x,hot){
    const base=HORIZON,w=190,h=520,top=base-h;
    const g=c.createLinearGradient(0,top,0,base);g.addColorStop(0,'rgba(220,210,255,.15)');g.addColorStop(.6,'rgba(170,185,255,.45)');g.addColorStop(1,'rgba(255,248,230,.85)');
    c.fillStyle=g;c.beginPath();c.moveTo(x-w+26,base);c.lineTo(x-w+26,top+110);c.quadraticCurveTo(x-w+26,top+30,x,top);c.quadraticCurveTo(x+w-26,top+30,x+w-26,top+110);c.lineTo(x+w-26,base);c.closePath();c.fill();
    c.strokeStyle='rgba(235,240,255,.95)';c.lineWidth=3;c.beginPath();c.moveTo(x-w,base);c.lineTo(x-w,top+120);c.quadraticCurveTo(x-w,top+20,x,top-36);c.quadraticCurveTo(x+w,top+20,x+w,top+120);c.lineTo(x+w,base);c.stroke();
    c.lineWidth=1.3;for(let k=1;k<=3;k++){const i=k*14;c.strokeStyle=`rgba(225,232,255,${.8-k*.15})`;c.beginPath();c.moveTo(x-w+i,base);c.lineTo(x-w+i,top+120+i);c.quadraticCurveTo(x-w+i,top+30+i,x,top-20+i*1.2);c.quadraticCurveTo(x+w-i,top+30+i,x+w-i,top+120+i);c.lineTo(x+w-i,base);c.stroke()}
    c.beginPath();c.moveTo(x,top-20);c.lineTo(x,base);for(let k=-3;k<=3;k++){c.moveTo(x+k*40,base);c.lineTo(x+k*14,top+60)}c.lineWidth=.8;c.strokeStyle='rgba(235,240,255,.35)';c.stroke();
    spire(c,x-w,base-12,330,16,.8,false);spire(c,x+w,base-12,330,16,.8,false);spire(c,x,top-36,120,9,.9,false);
    c.globalCompositeOperation='lighter';const pg=c.createRadialGradient(x,base-40,10,x,base-40,260);pg.addColorStop(0,`rgba(255,244,220,${hot?.8:.55})`);pg.addColorStop(1,'rgba(160,180,255,0)');c.fillStyle=pg;c.fillRect(x-280,base-300,560,330);c.globalCompositeOperation='source-over';
}
function pavilion(c,x,hot){
    const base=HORIZON,rr_=130,top=base-190;
    c.globalCompositeOperation='lighter';const pg=c.createRadialGradient(x,base-90,10,x,base-90,240);pg.addColorStop(0,`rgba(255,226,170,${hot?.75:.5})`);pg.addColorStop(1,'rgba(200,170,255,0)');c.fillStyle=pg;c.fillRect(x-250,base-330,500,360);c.globalCompositeOperation='source-over';
    c.strokeStyle='rgba(235,240,255,.95)';c.lineWidth=2.4;
    for(let k=-3;k<=3;k++){const px=x+k*rr_/3*.95;c.beginPath();c.moveTo(px,base);c.lineTo(px,top+10);c.stroke()}
    c.lineWidth=1.4;c.beginPath();c.moveTo(x-rr_-14,base);c.lineTo(x+rr_+14,base);c.moveTo(x-rr_-8,base-14);c.lineTo(x+rr_+8,base-14);c.stroke();
    c.fillStyle='rgba(60,60,140,.35)';c.beginPath();c.ellipse(x,top+8,rr_+20,70,0,Math.PI,0);c.fill();c.lineWidth=2.2;c.stroke();
    c.lineWidth=1;for(let k=-4;k<=4;k++){c.beginPath();c.moveTo(x+k*(rr_+20)/4.2,top+8);c.quadraticCurveTo(x+k*(rr_+20)/8,top-50,x,top-62);c.stroke()}
    spire(c,x,top-62,70,6,.95,false);c.fillStyle='#fff';c.beginPath();c.arc(x,top-136,3,0,TAU);c.fill();
    // 액자(작가 초상 대신 빛)
    const fl=.75+.25*Math.sin(t*1.6);c.fillStyle=`rgba(255,240,205,${.28*fl})`;rr(c,x-28,base-140,56,86,28);c.fill();c.strokeStyle='rgba(255,255,255,.8)';c.lineWidth=1.4;c.stroke();
    // 곡선 리본 장식
    c.strokeStyle='rgba(210,200,255,.55)';c.lineWidth=1.2;c.beginPath();c.ellipse(x,top-18,rr_+70,24,Math.sin(t*.3)*.05,0,TAU);c.stroke();
}
function tower(c,x,hot){
    const base=HORIZON;
    const tiers=[[110,60,0],[88,70,60],[66,80,130],[46,90,210],[30,95,300]];
    for(const[w,h,y0]of tiers){const top=base-y0-h;const g=c.createLinearGradient(0,top,0,top+h);g.addColorStop(0,'rgba(200,210,255,.55)');g.addColorStop(1,'rgba(70,80,170,.35)');c.fillStyle=g;c.strokeStyle='rgba(235,240,255,.9)';c.lineWidth=1.6;
      c.beginPath();c.moveTo(x-w,top+h);c.lineTo(x-w*.85,top);c.lineTo(x+w*.85,top);c.lineTo(x+w,top+h);c.closePath();c.fill();c.stroke();
      for(let k=-1;k<=1;k++){const f=.55+.45*Math.sin(t*1.1+k*2+y0);c.fillStyle=`rgba(255,238,200,${.5*f+(hot?.3:0)})`;rr(c,x+k*w*.42-6,top+h*.3,12,h*.42,6);c.fill()}}
    spire(c,x,base-395,210,16,.95,false);
    // 회전 링
    c.strokeStyle='rgba(225,232,255,.75)';c.lineWidth=1.3;for(let k=0;k<2;k++){c.beginPath();c.ellipse(x,base-250,120+k*24,16+k*5,t*.25*(k?-1:1)*.2,0,TAU);c.stroke()}
    c.fillStyle='#fff';for(let k=0;k<6;k++){const a=t*.8+k*TAU/6;c.beginPath();c.arc(x+Math.cos(a)*120,base-250+Math.sin(a)*16,2.4,0,TAU);c.fill()}
    c.globalCompositeOperation='lighter';const pg=c.createRadialGradient(x,base-240,10,x,base-240,320);pg.addColorStop(0,`rgba(170,190,255,${hot?.5:.28})`);pg.addColorStop(1,'rgba(160,180,255,0)');c.fillStyle=pg;c.fillRect(x-330,base-560,660,640);c.globalCompositeOperation='source-over';
}
function observatory(c,x,hot){
    const base=HORIZON,r=140,top=base-170;
    c.fillStyle='rgba(60,70,160,.4)';c.strokeStyle='rgba(235,240,255,.9)';c.lineWidth=2;
    c.beginPath();c.moveTo(x-r,base);c.lineTo(x-r,top);c.arc(x,top,r,Math.PI,0);c.lineTo(x+r,base);c.closePath();c.fill();c.stroke();
    c.lineWidth=1;for(let k=-3;k<=3;k++){c.beginPath();c.moveTo(x+k*r/3.4,base);c.lineTo(x+k*r/3.4,top+Math.sqrt(Math.max(0,r*r-(k*r/3.4)**2))*-1);c.stroke()}
    c.strokeStyle='rgba(225,235,255,.6)';c.beginPath();c.moveTo(x-8,top-r);c.lineTo(x-8,top);c.moveTo(x+8,top-r);c.lineTo(x+8,top);c.stroke();
    // 아밀러리 구
    const cy=top-r-110,gx=x;
    const cg=c.createRadialGradient(gx,cy,2,gx,cy,34);cg.addColorStop(0,'#fff');cg.addColorStop(.4,'rgba(170,190,255,.9)');cg.addColorStop(1,'rgba(120,140,255,.0)');c.globalCompositeOperation='lighter';c.fillStyle=cg;c.beginPath();c.arc(gx,cy,48,0,TAU);c.fill();c.globalCompositeOperation='source-over';
    c.lineWidth=1.5;for(let k=0;k<4;k++){c.strokeStyle=`rgba(225,232,255,${.85-k*.12})`;c.beginPath();c.ellipse(gx,cy,70+k*10,(70+k*10)*Math.abs(Math.cos(t*.35+k*.9))+3,t*.15*(k%2?1:-1)+k*.8,0,TAU);c.stroke()}
    c.fillStyle='#fff';for(let k=0;k<5;k++){const a=t*(.5+k*.13)+k;c.beginPath();c.arc(gx+Math.cos(a)*(90+k*10),cy+Math.sin(a)*34,2.6,0,TAU);c.fill()}
    c.globalCompositeOperation='lighter';const pg=c.createRadialGradient(x,cy,10,x,cy,340);pg.addColorStop(0,`rgba(180,160,255,${hot?.5:.3})`);pg.addColorStop(1,'rgba(160,170,255,0)');c.fillStyle=pg;c.fillRect(x-350,cy-350,700,700);c.globalCompositeOperation='source-over';
}
let wheelAng=0,carAng=0;
function ferris(c,hot){
    const{x,y:cy,R:Rr}=WHEEL,base=HORIZON,a0=wheelAng;
    c.lineCap='round';
    // 지지대
    c.strokeStyle='rgba(215,224,255,.8)';c.lineWidth=3.4;for(const s of[-1,1]){c.beginPath();c.moveTo(x,cy);c.lineTo(x+s*Rr*.46,base);c.stroke()}
    c.lineWidth=1.1;c.strokeStyle='rgba(215,224,255,.45)';for(let k=1;k<8;k++){const f=k/8,yy=cy+(base-cy)*f,dx=Rr*.46*f;c.beginPath();c.moveTo(x-dx,yy);c.lineTo(x+dx,yy);c.moveTo(x-dx,yy);c.lineTo(x+dx*(k%2?.7:1.3)*0+dx*(((k+1)/8)/f),cy+(base-cy)*((k+1)/8));c.stroke()}
    // 위성 링(뒤)
    const ring=(back)=>{c.save();c.translate(x,cy);c.rotate(-.2);c.strokeStyle='rgba(230,236,255,.6)';c.lineWidth=1.4;c.beginPath();c.ellipse(0,0,Rr*1.42,Rr*.3,0,back?Math.PI:0,back?TAU:Math.PI);c.stroke();
      c.fillStyle='#fff';for(let k=0;k<14;k++){const a=t*.22*boost+k*TAU/14,sn=Math.sin(a);if((sn<0)===back){c.globalAlpha=.9;c.beginPath();c.arc(Math.cos(a)*Rr*1.42,sn*Rr*.3,2.2,0,TAU);c.fill()}}c.globalAlpha=1;c.restore()};
    ring(true);
    // 림
    const grd=c.createRadialGradient(x,cy,Rr*.2,x,cy,Rr);grd.addColorStop(0,'rgba(150,170,255,.16)');grd.addColorStop(1,'rgba(110,130,255,.03)');c.fillStyle=grd;c.beginPath();c.arc(x,cy,Rr,0,TAU);c.fill();
    c.strokeStyle='rgba(240,244,255,.95)';c.lineWidth=3.2;c.beginPath();c.arc(x,cy,Rr,0,TAU);c.stroke();
    c.lineWidth=1.4;c.strokeStyle='rgba(225,232,255,.8)';c.beginPath();c.arc(x,cy,Rr-14,0,TAU);c.stroke();
    c.strokeStyle='rgba(225,232,255,.55)';c.beginPath();c.arc(x,cy,Rr*.62,0,TAU);c.stroke();c.beginPath();c.arc(x,cy,Rr*.3,0,TAU);c.stroke();
    // 스포크
    c.lineWidth=1.1;c.strokeStyle='rgba(225,232,255,.75)';c.beginPath();for(let k=0;k<24;k++){const a=a0+k*TAU/24;c.moveTo(x+Math.cos(a)*Rr*.1,cy+Math.sin(a)*Rr*.1);c.lineTo(x+Math.cos(a)*Rr,cy+Math.sin(a)*Rr)}c.stroke();
    c.strokeStyle='rgba(225,232,255,.35)';c.beginPath();for(let k=0;k<24;k++){const a=a0+(k+.5)*TAU/24;c.moveTo(x+Math.cos(a)*Rr*.62,cy+Math.sin(a)*Rr*.62);c.lineTo(x+Math.cos(a+.13)*Rr,cy+Math.sin(a+.13)*Rr)}c.stroke();
    // 전구
    for(let k=0;k<72;k++){const a=a0*.4+k*TAU/72,f=.5+.5*Math.sin(t*2.4+k*.9+energy*6);c.fillStyle=`rgba(255,244,222,${.35+.6*f})`;c.beginPath();c.arc(x+Math.cos(a)*(Rr+5),cy+Math.sin(a)*(Rr+5),2.1+f*.9,0,TAU);c.fill()}
    // 곤돌라
    for(let k=0;k<16;k++){const a=a0+k*TAU/16,gx=x+Math.cos(a)*Rr,gy=cy+Math.sin(a)*Rr;
      c.strokeStyle='rgba(225,232,255,.8)';c.lineWidth=1.3;c.beginPath();c.moveTo(gx,gy);c.lineTo(gx,gy+20);c.stroke();
      const sw=Math.sin(t*1.2+k)*1.5,gg=c.createLinearGradient(gx-13,gy+20,gx+13,gy+52);gg.addColorStop(0,'rgba(215,228,255,.6)');gg.addColorStop(1,'rgba(110,130,235,.3)');
      c.fillStyle=gg;rr(c,gx-13+sw,gy+20,26,30,8);c.fill();c.strokeStyle='rgba(240,244,255,.95)';c.lineWidth=1.2;c.stroke();
      c.fillStyle=`rgba(255,238,196,${.5+.3*Math.sin(t*1.8+k*1.7)})`;rr(c,gx-8+sw,gy+26,16,13,4);c.fill()}
    // 허브 광원
    c.globalCompositeOperation='lighter';const hg=c.createRadialGradient(x,cy,0,x,cy,Rr*.55);hg.addColorStop(0,`rgba(255,255,255,${.95})`);hg.addColorStop(.12,`rgba(200,215,255,${.6+energy*.5})`);hg.addColorStop(1,'rgba(140,160,255,0)');c.fillStyle=hg;c.beginPath();c.arc(x,cy,Rr*.55,0,TAU);c.fill();
    if(hot){const og=c.createRadialGradient(x,cy,Rr*.7,x,cy,Rr*1.25);og.addColorStop(0,'rgba(170,190,255,0)');og.addColorStop(.7,'rgba(170,190,255,.22)');og.addColorStop(1,'rgba(170,190,255,0)');c.fillStyle=og;c.beginPath();c.arc(x,cy,Rr*1.25,0,TAU);c.fill()}
    c.globalCompositeOperation='source-over';
    ring(false);
}
function horsePath(c,ph,dir){
    // 크리스털 목마 (오른쪽을 보는 기준, 로컬 좌표)
    c.save();c.scale(dir,1);
    const lg=Math.sin(ph)*.45;
    const body=c.createLinearGradient(-40,-30,40,24);body.addColorStop(0,'rgba(235,242,255,.85)');body.addColorStop(1,'rgba(110,130,235,.45)');
    c.fillStyle=body;c.strokeStyle='rgba(245,248,255,.98)';c.lineWidth=1.8;c.lineJoin='round';
    // 다리 4개
    c.lineCap='round';c.lineWidth=5;c.strokeStyle='rgba(215,226,255,.9)';
    const legs=[[24,8,1],[16,8,-1],[-22,8,-1],[-30,8,1]];
    for(const[lx,ly,sg]of legs){const a=lg*sg;c.beginPath();c.moveTo(lx,ly);const kx=lx+Math.sin(a)*14+4,ky=ly+16;c.lineTo(kx,ky);c.lineTo(kx+Math.sin(a*1.6)*10-(sg>0?-3:5),ky+18);c.stroke()}
    c.lineWidth=1.6;c.strokeStyle='rgba(245,248,255,.98)';
    // 몸통+목+머리
    c.beginPath();c.moveTo(-34,-6);c.bezierCurveTo(-36,-24,-8,-26,10,-22);c.bezierCurveTo(22,-22,28,-34,34,-52);c.lineTo(44,-60);c.bezierCurveTo(52,-64,66,-52,68,-44);c.lineTo(62,-40);c.bezierCurveTo(56,-40,50,-36,46,-26);c.bezierCurveTo(44,-8,38,8,24,12);c.bezierCurveTo(8,16,-14,16,-26,12);c.bezierCurveTo(-36,8,-38,0,-34,-6);c.closePath();c.fill();c.stroke();
    // 갈기, 꼬리, 귀
    c.strokeStyle='rgba(255,255,255,.95)';c.lineWidth=2.2;c.beginPath();c.moveTo(32,-54);c.bezierCurveTo(22,-48,24,-30,12,-24);c.moveTo(36,-56);c.bezierCurveTo(28,-52,28,-38,20,-30);c.stroke();
    c.beginPath();c.moveTo(-34,-6);c.bezierCurveTo(-54,-4,-58,14,-50,30);c.moveTo(-36,-4);c.bezierCurveTo(-48,2,-48,16,-44,28);c.stroke();
    c.fillStyle='rgba(255,255,255,.95)';c.beginPath();c.moveTo(40,-60);c.lineTo(42,-72);c.lineTo(48,-62);c.closePath();c.fill();
    c.fillStyle='#fff';c.beginPath();c.arc(52,-50,1.8,0,TAU);c.fill();
    // 안장 광택
    c.strokeStyle='rgba(255,236,190,.9)';c.lineWidth=2;c.beginPath();c.moveTo(-10,-22);c.quadraticCurveTo(0,-14,10,-22);c.stroke();
    c.restore();
}
const horsePos=[];
function carousel(c,hot){
    const x=CAR.x,rx=CAR.rx,py=HORIZON,canopyY=py-262;
    c.globalCompositeOperation='lighter';const pg=c.createRadialGradient(x,py-120,10,x,py-120,330);pg.addColorStop(0,`rgba(255,226,170,${hot?.55:.38})`);pg.addColorStop(1,'rgba(190,160,255,0)');c.fillStyle=pg;c.fillRect(x-340,py-460,680,520);c.globalCompositeOperation='source-over';
    // 중앙 기둥
    const cg=c.createLinearGradient(x-26,0,x+26,0);cg.addColorStop(0,'rgba(150,165,240,.6)');cg.addColorStop(.5,'rgba(255,250,235,.95)');cg.addColorStop(1,'rgba(110,125,220,.6)');c.fillStyle=cg;rr(c,x-24,canopyY,48,py-canopyY,10);c.fill();c.strokeStyle='rgba(240,244,255,.9)';c.lineWidth=1.4;c.stroke();
    const items=[];for(let i=0;i<7;i++){const a=carAng+i*TAU/7;items.push({i,a,s:Math.sin(a),cx_:x+Math.cos(a)*rx*.86,cy_:py+Math.sin(a)*CAR.ry*.86})}
    items.sort((p,q)=>p.s-q.s);
    const drawItem=(it)=>{const bob=Math.sin(t*2.2*Math.sqrt(boost)+it.i*1.3)*6,depth=(it.s+1)*.5,sc_=.68+depth*.28,hx=it.cx_,hy=it.cy_-84+bob;
      c.strokeStyle='rgba(235,240,255,.85)';c.lineWidth=2.2;c.beginPath();c.moveTo(hx,canopyY+30+it.s*8);c.lineTo(hx,hy+60*sc_);c.stroke();
      const dir=-Math.sin(it.a)>=0?1:-1;
      c.save();c.translate(hx,hy);c.scale(sc_*.9,sc_*.9);horsePath(c,t*5*Math.sqrt(boost)+it.i,dir);c.restore();
      horsePos[it.i]={x:hx,y:hy-20*sc_,r:46*sc_};
      if(hotHorse===it.i){c.globalCompositeOperation='lighter';const hg=c.createRadialGradient(hx,hy,5,hx,hy,90);hg.addColorStop(0,'rgba(200,215,255,.7)');hg.addColorStop(1,'rgba(200,215,255,0)');c.fillStyle=hg;c.fillRect(hx-100,hy-100,200,200);c.globalCompositeOperation='source-over'}};
    for(const it of items)if(it.s<0)drawItem(it);
    // 캐노피
    const cgr=c.createLinearGradient(0,canopyY-90,0,canopyY+34);cgr.addColorStop(0,'rgba(235,240,255,.85)');cgr.addColorStop(1,'rgba(120,135,235,.55)');
    c.fillStyle=cgr;c.strokeStyle='rgba(245,248,255,.98)';c.lineWidth=2;
    c.beginPath();c.moveTo(x-rx-16,canopyY+26);c.quadraticCurveTo(x-rx*.4,canopyY-30,x,canopyY-96);c.quadraticCurveTo(x+rx*.4,canopyY-30,x+rx+16,canopyY+26);
    for(let k=8;k>=-8;k--){const px=x+k*(rx+16)/8;c.quadraticCurveTo(px+(rx+16)/16,canopyY+26+22,px,canopyY+26)}c.closePath();c.fill();c.stroke();
    c.lineWidth=1;c.strokeStyle='rgba(245,248,255,.6)';for(let k=-6;k<=6;k++){c.beginPath();c.moveTo(x,canopyY-96);c.lineTo(x+k*(rx+16)/6.2,canopyY+26);c.stroke()}
    for(let k=0;k<26;k++){const f=.4+.6*Math.sin(t*3+k*1.3+energy*6),px=x-rx-16+k*(2*rx+32)/25;c.fillStyle=`rgba(255,240,205,${f})`;c.beginPath();c.arc(px,canopyY+26+Math.sin(k*TAU/25*2)*0+(k%2?8:0),2.4,0,TAU);c.fill()}
    spire(c,x,canopyY-96,84,7,1,false);c.fillStyle='#fff';c.beginPath();c.arc(x,canopyY-182,3.4,0,TAU);c.fill();
    for(const it of items)if(it.s>=0)drawItem(it);
}
function echoObelisk(c,hot){
    const x=5100,cy=HORIZON-150,w=44*Math.abs(Math.cos(t*.4))+10;
    c.fillStyle='rgba(190,205,255,.35)';c.strokeStyle='rgba(245,248,255,.95)';c.lineWidth=1.8;
    c.beginPath();c.moveTo(x,cy-150);c.lineTo(x+w,cy-20);c.lineTo(x,cy+120);c.lineTo(x-w,cy-20);c.closePath();c.fill();c.stroke();
    c.beginPath();c.moveTo(x,cy-150);c.lineTo(x,cy+120);c.moveTo(x-w,cy-20);c.lineTo(x+w,cy-20);c.lineWidth=.9;c.stroke();
    c.globalCompositeOperation='lighter';const g=c.createRadialGradient(x,cy-20,0,x,cy-20,220);g.addColorStop(0,`rgba(255,255,255,${.7+energy})`);g.addColorStop(.2,'rgba(170,190,255,.4)');g.addColorStop(1,'rgba(150,170,255,0)');c.fillStyle=g;c.fillRect(x-230,cy-250,460,460);
    for(let k=0;k<9;k++){const a=t*.45+k*TAU/9;const rx_=160+Math.sin(k)*40;c.fillStyle='rgba(235,240,255,.85)';c.beginPath();c.arc(x+Math.cos(a)*rx_,cy-20+Math.sin(a*1.3)*70,2.2,0,TAU);c.fill()}
    c.globalCompositeOperation='source-over';
}
function mainLayer(c){
    const p=1;c.setTransform(DPR*S,0,0,DPR*S,DPR*(W/2-(cam.x+camOff.x)*S),DPR*(H/2-(cam.y+camOff.y)*S));
    for(const l of lamps)lampPost(c,l.x,500+(l.x%3)*20,false,l.ph,false);
    gateArch(c,ST[0].x,hotId==='gate');pavilion(c,ST[1].x,hotId==='artist');
    lampPost(c,LAMP.x,LAMP.top,hotId==='letter',0,true);
    tower(c,ST.find(s=>s.id==='work').x,hotId==='work');ferris(c,hotId==='philo');carousel(c,hotId==='journey');observatory(c,ST.find(s=>s.id==='making').x,hotId==='making');echoObelisk(c,hotId==='echo');
    if(birdState)drawWorldBird(c);
}
/* ───────── 바닥·반사·사람 ───────── */
function person(c,x,y,s,ph,dir,carry,kind,flip,say){
    c.save();c.translate(x,y);c.scale(dir*s,flip?-s:s);
    const sw=Math.sin(ph)*.55,rim='rgba(190,205,255,.75)';
    c.lineWidth=2.2/s;c.strokeStyle='rgba(8,10,28,.95)';c.lineCap='round';
    for(const sg of[-1,1]){c.beginPath();c.moveTo(0,-34);c.lineTo(Math.sin(sw*sg)*14,0);c.stroke()}
    const bodyG=c.createLinearGradient(0,-88,0,-30);bodyG.addColorStop(0,'#1a2050');bodyG.addColorStop(1,'#070918');
    c.fillStyle=bodyG;c.strokeStyle=rim;c.lineWidth=1/s;
    c.beginPath();if(kind){c.moveTo(-8,-82);c.lineTo(8,-82);c.lineTo(18,-26);c.lineTo(-18,-26)}else{c.moveTo(-9,-82);c.lineTo(9,-82);c.lineTo(11,-56);c.lineTo(13,-30);c.lineTo(-13,-30);c.lineTo(-11,-56)}c.closePath();c.fill();c.stroke();
    c.beginPath();c.arc(0,-92,9,0,TAU);c.fillStyle='#0b0e26';c.fill();c.stroke();
    if(say){c.fillStyle='rgba(255,255,255,.9)';c.beginPath();c.arc(0,-92,2.2,0,TAU);c.fill()}
    c.strokeStyle='#0b0e26';c.lineWidth=2.6/s;c.beginPath();c.moveTo(-8,-76);c.lineTo(-12-Math.sin(sw)*3,-52);c.stroke();
    if(carry===1){c.beginPath();c.moveTo(8,-76);c.lineTo(15,-58);c.stroke();const og=c.createRadialGradient(17,-54,0,17,-54,22);og.addColorStop(0,'rgba(255,245,215,1)');og.addColorStop(.3,'rgba(190,205,255,.7)');og.addColorStop(1,'rgba(170,190,255,0)');c.globalCompositeOperation='lighter';c.fillStyle=og;c.fillRect(-10,-80,60,60);c.globalCompositeOperation='source-over'}
    else if(carry===2){c.beginPath();c.moveTo(8,-76);c.lineTo(14,-96);c.stroke();c.strokeStyle='rgba(210,222,255,.8)';c.lineWidth=1/s;c.beginPath();c.moveTo(14,-96);c.lineTo(14,-128);c.stroke();c.fillStyle='rgba(205,190,255,.8)';c.beginPath();c.ellipse(14,-142,10,14,0,0,TAU);c.fill()}
    else{c.beginPath();c.moveTo(8,-76);c.lineTo(11,-52);c.stroke()}
    c.restore();
}
function groundPass(c,fy){
    // 월드 좌표계로 바닥 장식 (카메라 변환)
    c.setTransform(DPR*S,0,0,DPR*S,DPR*(W/2-(cam.x+camOff.x)*S),DPR*(H/2-(cam.y+camOff.y)*S));
    c.globalCompositeOperation='lighter';
    // 정거장 바닥 빛
    for(const s of ST){const hot=hotId===s.id,rg=c.createRadialGradient(s.x,HORIZON+36,0,s.x,HORIZON+36,230);rg.addColorStop(0,`rgba(190,205,255,${hot?.5:.25})`);rg.addColorStop(1,'rgba(160,180,255,0)');c.fillStyle=rg;c.beginPath();c.ellipse(s.x,HORIZON+40,260,58,0,0,TAU);c.fill();
      c.strokeStyle=`rgba(225,232,255,${hot?.9:.4})`;c.lineWidth=1.2;c.beginPath();c.ellipse(s.x,HORIZON+40,120+Math.sin(t*1.5)*6,24+Math.sin(t*1.5)*1.5,0,0,TAU);c.stroke()}
    // 회전목마 플랫폼
    c.globalCompositeOperation='source-over';
    const x=CAR.x;const pg=c.createLinearGradient(0,HORIZON-10,0,HORIZON+60);pg.addColorStop(0,'rgba(190,205,255,.7)');pg.addColorStop(1,'rgba(40,50,130,.5)');
    c.fillStyle=pg;c.strokeStyle='rgba(240,244,255,.95)';c.lineWidth=2;c.beginPath();c.ellipse(x,HORIZON+14,CAR.rx+20,CAR.ry+8,0,0,TAU);c.fill();c.stroke();
    c.beginPath();c.ellipse(x,HORIZON+8,CAR.rx,CAR.ry,0,0,TAU);c.strokeStyle='rgba(220,228,255,.6)';c.lineWidth=1.2;c.stroke();
    for(let k=0;k<7;k++){const a=carAng+k*TAU/7;c.fillStyle='rgba(255,240,205,.9)';c.beginPath();c.arc(x+Math.cos(a)*CAR.rx*.97,HORIZON+14+Math.sin(a)*(CAR.ry+8)*.97,2.4,0,TAU);c.fill()}
    // 호수
    const ex=5100,ey=HORIZON+110;const wg=c.createRadialGradient(ex,ey,10,ex,ey,360);wg.addColorStop(0,'rgba(120,140,255,.5)');wg.addColorStop(.7,'rgba(40,50,140,.45)');wg.addColorStop(1,'rgba(10,12,40,.5)');
    c.fillStyle=wg;c.beginPath();c.ellipse(ex,ey,360,84,0,0,TAU);c.fill();c.strokeStyle='rgba(235,240,255,.9)';c.lineWidth=2.4;c.stroke();c.lineWidth=1;c.strokeStyle='rgba(225,232,255,.5)';c.beginPath();c.ellipse(ex,ey,380,92,0,0,TAU);c.stroke();
    c.globalCompositeOperation='lighter';
    for(let k=0;k<4;k++){const f=((t*.22+k/4)%1);c.strokeStyle=`rgba(210,222,255,${(1-f)*.7})`;c.lineWidth=1.4;c.beginPath();c.ellipse(ex,ey,40+f*320,10+f*74,0,0,TAU);c.stroke()}
    c.globalCompositeOperation='source-over';
}
function composeFloor(m){
    const fyc=Math.round(sY(HORIZON)*DPR),Wp=m.canvas.width,Hp=m.canvas.height;
    if(fyc>=Hp)return;
    const fy=Math.max(0,fyc),rh=Math.min(Hp-fy,fyc),step=Math.max(2,Math.round(2.4*DPR));
    // Keep the illustration's own mirror floor. Reflect only the live Canvas
    // elements so the animated wheel, lights and visitors leave a second echo.
    m.save();m.beginPath();m.rect(0,fy,Wp,Hp-fy);m.clip();
    m.globalCompositeOperation='screen';m.imageSmoothingEnabled=true;
    for(let y=0;y<rh;y+=step){
        const f=y/Math.max(1,rh),wob=Math.sin(y/(9*DPR)+t*1.35)*(1.2+f*7)*DPR+Math.sin(y/(23*DPR)-t*.7)*3*DPR;
        m.globalAlpha=.18*Math.pow(1-f,1.3);
        m.drawImage(sc,0,fyc-y-step,Wp,step,wob,fyc+y,Wp,step);
    }
    m.globalAlpha=1;m.globalCompositeOperation='lighter';
    const sh=m.createRadialGradient(mouse.x*Wp,fyc+(Hp-fyc)*.1,0,mouse.x*Wp,fyc+(Hp-fyc)*.1,Wp*.4);
    sh.addColorStop(0,'rgba(170,190,255,.12)');sh.addColorStop(1,'rgba(170,190,255,0)');m.fillStyle=sh;m.fillRect(0,fy,Wp,Hp);
    m.strokeStyle='rgba(210,224,255,.07)';m.lineWidth=DPR;
    for(let k=1;k<9;k++){const yy=fyc+Math.pow(k/9,2.2)*(Hp-fyc);m.beginPath();m.moveTo(0,yy);m.lineTo(Wp,yy);m.stroke()}
    m.globalCompositeOperation='source-over';m.restore();
    m.save();m.globalCompositeOperation='lighter';
    const hg=m.createLinearGradient(0,fyc-24*DPR,0,fyc+42*DPR);hg.addColorStop(0,'rgba(160,175,255,0)');hg.addColorStop(.45,'rgba(200,210,255,.14)');hg.addColorStop(1,'rgba(160,175,255,0)');m.fillStyle=hg;m.fillRect(0,fyc-24*DPR,Wp,68*DPR);m.restore();
}
function personY(p){return p.y+p.h*.5}
function drawPeople(m,flip){
    const sx=DPR*S,tx=DPR*(W/2-(cam.x+camOff.x)*S),ty=DPR*(H/2-(cam.y+camOff.y)*S);
    m.setTransform(sx,0,0,sx,tx,ty);
    for(const p of people){
      if(!p.img.complete||!p.img.naturalWidth)continue;
      const x=p.x,y=p.y;
      if(flip){
        m.save();m.globalAlpha=.19;
        m.translate(x,y+p.h+2);m.scale(1,-.36);
        m.drawImage(p.img,0,0,p.w,p.h);
        m.restore();
      }else{
        m.save();
        const sway=Math.sin(t*p.speed*2.4+p.phase)*.018;
        m.translate(x+p.w/2,y+p.h/2);
        m.rotate(sway);
        m.translate(-p.w/2,-p.h/2);
        m.drawImage(p.img,0,0,p.w,p.h);
        m.restore();
      }
    }
    m.globalAlpha=1;
}
function foreground(m){/* The original illustration already contains its glass orbs and ribbons. */}
function fogAndFx(m,dt){
    m.setTransform(1,0,0,1,0,0);m.globalCompositeOperation='lighter';
    const fyc=sY(HORIZON)*DPR;
    for(const f of fogs){f.u=(f.u+f.sp*dt*.2)%1;const x=(((f.u*1.6-.3)*W-cam.x*S*.5%(W*1.6))%(W*1.6)+W*1.6)%(W*1.6)-W*.3,y=fyc+(f.y-HORIZON)*S*DPR*.5,w=f.w*S*DPR;
      const g=m.createRadialGradient(x*DPR,y,0,x*DPR,y,w*.5);g.addColorStop(0,`rgba(150,165,235,${f.a*(1+energy)})`);g.addColorStop(1,'rgba(150,165,235,0)');m.fillStyle=g;m.save();m.translate(x*DPR,y);m.scale(1,.32);m.translate(-x*DPR,-y);m.fillRect(x*DPR-w,y-w,w*2,w*2);m.restore()}
    // 빛의 입자
    for(const q of motes){const u=((q.u-cam.x*q.d*S/W*.5+t*q.sp)%1+1)%1,v=((q.v-t*q.sp*.5)%1+1)%1,x=u*W*DPR,y=v*H*DPR,tw_=.4+.6*Math.sin(t*q.s+q.ph),r=q.s*(.6+q.d*.6)*DPR;
      m.fillStyle=`rgba(215,225,255,${.55*tw_})`;m.beginPath();m.arc(x,y,r,0,TAU);m.fill();
      if(q.s>2){const g=m.createRadialGradient(x,y,0,x,y,r*6);g.addColorStop(0,`rgba(200,215,255,${.25*tw_})`);g.addColorStop(1,'rgba(200,215,255,0)');m.fillStyle=g;m.fillRect(x-r*6,y-r*6,r*12,r*12)}}
    // 유성
    if(Math.random()<dt*.18)shoot.push({x:rnd(.2,1)*W,y:rnd(0,.3)*H,vx:-rnd(500,900),vy:rnd(150,300),l:1});
    for(let i=shoot.length-1;i>=0;i--){const s=shoot[i];s.x+=s.vx*dt;s.y+=s.vy*dt;s.l-=dt*1.1;if(s.l<=0){shoot.splice(i,1);continue}const g=m.createLinearGradient(s.x*DPR,s.y*DPR,(s.x-s.vx*.12)*DPR,(s.y-s.vy*.12)*DPR);g.addColorStop(0,`rgba(255,255,255,${s.l})`);g.addColorStop(1,'rgba(255,255,255,0)');m.strokeStyle=g;m.lineWidth=1.6*DPR;m.beginPath();m.moveTo(s.x*DPR,s.y*DPR);m.lineTo((s.x-s.vx*.12)*DPR,(s.y-s.vy*.12)*DPR);m.stroke()}
    // 커서 스파클 & 클릭 파문
    for(let i=sparks.length-1;i>=0;i--){const s=sparks[i];s.l-=dt*1.4;if(s.l<=0){sparks.splice(i,1);continue}s.x+=s.vx*dt;s.y+=s.vy*dt;s.vy+=20*dt;const r=s.r*s.l*DPR;const g=m.createRadialGradient(s.x*DPR,s.y*DPR,0,s.x*DPR,s.y*DPR,r*5);g.addColorStop(0,`rgba(255,255,255,${s.l})`);g.addColorStop(1,'rgba(160,180,255,0)');m.fillStyle=g;m.fillRect(s.x*DPR-r*5,s.y*DPR-r*5,r*10,r*10)}
    for(let i=ripples.length-1;i>=0;i--){const r=ripples[i],a=(t-r.t0)/r.dur;if(a>=1){ripples.splice(i,1);continue}const rad=(30+a*r.max)*S*DPR;m.strokeStyle=`rgba(${r.col},${(1-a)*.8})`;m.lineWidth=(1.8-a)*DPR;m.beginPath();m.ellipse(sX(r.x)*DPR,sY(r.y)*DPR,rad,rad*.26,0,0,TAU);m.stroke();m.beginPath();m.ellipse(sX(r.x)*DPR,sY(r.y)*DPR,rad*.62,rad*.16,0,0,TAU);m.strokeStyle=`rgba(${r.col},${(1-a)*.4})`;m.stroke()}
    m.globalCompositeOperation='source-over';
}
function bloom(m){
    // Keep ride geometry and labels crisp. Light halos are drawn locally by each object.
    return;
}
/* ───────── 원본 일러스트 스프라이트: 관람차 · 인물 · 흰 새 ───────── */
let birdState=null;

/* Crystal bridge + Ferris wheel A-frame: the wheel is physically anchored to the palace. */
function drawWheelFoundation(c){
  const x=WHEEL.x,y=WHEEL.y,deck=HORIZON-6;
  c.save();c.lineJoin='round';c.lineCap='round';
  // A low, restrained contact glow makes the structure settle into the arcade roof.
  const halo=c.createRadialGradient(x,deck+2,8,x,deck+2,245);
  halo.addColorStop(0,'rgba(175,195,255,.13)');halo.addColorStop(1,'rgba(105,130,220,0)');
  c.globalCompositeOperation='lighter';c.fillStyle=halo;c.fillRect(x-260,deck-65,520,130);c.globalCompositeOperation='source-over';
  const drawBeam=(x1,y1,x2,y2,w,alpha=.72)=>{
    const dx=x2-x1,dy=y2-y1,len=Math.hypot(dx,dy),nx=-dy/len*w/2,ny=dx/len*w/2;
    const g=c.createLinearGradient(x1+nx,y1+ny,x1-nx,y1-ny);
    g.addColorStop(0,`rgba(92,111,177,${alpha*.54})`);g.addColorStop(.28,`rgba(209,224,255,${alpha})`);
    g.addColorStop(.56,`rgba(123,145,209,${alpha*.78})`);g.addColorStop(.82,`rgba(239,245,255,${alpha*.88})`);g.addColorStop(1,`rgba(73,91,158,${alpha*.56})`);
    c.fillStyle=g;c.beginPath();c.moveTo(x1+nx,y1+ny);c.lineTo(x2+nx,y2+ny);c.lineTo(x2-nx,y2-ny);c.lineTo(x1-nx,y1-ny);c.closePath();c.fill();
    c.strokeStyle=`rgba(246,249,255,${alpha*.7})`;c.lineWidth=.8;c.beginPath();c.moveTo(x1+nx*.62,y1+ny*.62);c.lineTo(x2+nx*.62,y2+ny*.62);c.stroke();
  };
  // The wheel rests on two slender buttresses integrated into the palace arcade.
  for(const side of [-1,1]){
    const bx=x+side*150,top=deck-150,bottom=deck+3;
    // Lower-rim struts meet the tower capitals, not the empty air below the wheel.
    drawBeam(x+side*105,y+142,bx,top+5,10,.76);
    // Tapered crystal pier: transparent enough to keep the original palace visible.
    const pg=c.createLinearGradient(bx-17,0,bx+17,0);
    pg.addColorStop(0,'rgba(54,69,137,.48)');pg.addColorStop(.27,'rgba(159,177,230,.62)');
    pg.addColorStop(.5,'rgba(226,237,255,.7)');pg.addColorStop(.76,'rgba(125,147,213,.62)');pg.addColorStop(1,'rgba(48,62,126,.48)');
    c.fillStyle=pg;c.beginPath();c.moveTo(bx-11,bottom);c.lineTo(bx-10,top+14);c.lineTo(bx,top-7);c.lineTo(bx+10,top+14);c.lineTo(bx+12,bottom);c.closePath();c.fill();
    c.strokeStyle='rgba(236,244,255,.62)';c.lineWidth=1;c.stroke();
    // A narrow pointed lancet echoes the cathedral windows.
    c.strokeStyle='rgba(43,57,117,.58)';c.lineWidth=3.2;c.beginPath();c.moveTo(bx,top+25);c.lineTo(bx,deck-18);c.stroke();
    c.strokeStyle='rgba(232,241,255,.56)';c.lineWidth=.9;c.beginPath();c.moveTo(bx-5,top+28);c.lineTo(bx-5,deck-19);c.moveTo(bx+5,top+28);c.lineTo(bx+5,deck-19);c.stroke();
    for(const yy of [top+48,top+96,deck-30]){c.strokeStyle='rgba(244,248,255,.56)';c.lineWidth=1.2;c.beginPath();c.moveTo(bx-11,yy);c.lineTo(bx+11,yy);c.stroke()}
    // Small footing locks the pier into the bridge without making a bulky platform.
    const foot=c.createLinearGradient(bx-23,0,bx+23,0);foot.addColorStop(0,'rgba(62,78,145,.58)');foot.addColorStop(.4,'rgba(219,231,255,.7)');foot.addColorStop(1,'rgba(51,66,132,.58)');
    c.fillStyle=foot;c.fillRect(bx-22,deck-5,44,8);c.strokeStyle='rgba(239,246,255,.62)';c.lineWidth=.9;c.strokeRect(bx-22,deck-5,44,8);
    // A small diamond collar marks the contact point at the wheel.
    c.save();c.translate(x+side*105,y+142);c.rotate(Math.PI/4);c.fillStyle='rgba(225,237,255,.78)';c.fillRect(-4,-4,8,8);c.strokeStyle='rgba(93,113,184,.7)';c.lineWidth=.8;c.strokeRect(-4,-4,8,8);c.restore();
  }
  // A modest central spine joins the wheel's lower axle to the palace portal.
  drawBeam(x,y+165,x,deck-26,6,.48);
  // The connecting bridge is an arched continuation of the existing arcade.
  c.strokeStyle='rgba(221,234,255,.58)';c.lineWidth=2.8;c.beginPath();
  c.moveTo(x-300,deck-5);c.quadraticCurveTo(x-150,deck-42,x,deck-10);c.quadraticCurveTo(x+150,deck-42,x+300,deck-5);c.stroke();
  c.strokeStyle='rgba(102,125,192,.52)';c.lineWidth=1.2;c.beginPath();
  c.moveTo(x-300,deck+3);c.quadraticCurveTo(x-150,deck-31,x,deck-2);c.quadraticCurveTo(x+150,deck-31,x+300,deck+3);c.stroke();
  // Fine balustrade posts and pointed arches merge the new bridge with the city.
  c.strokeStyle='rgba(219,232,255,.44)';c.lineWidth=.85;
  for(let k=-11;k<=11;k++){
    const xx=x+k*25,yy=deck-5-Math.sin((k+11)/22*Math.PI)*15;
    c.beginPath();c.moveTo(xx,yy);c.lineTo(xx,deck+2);c.stroke();
    if(k%3===0){c.fillStyle='rgba(247,250,255,.75)';c.beginPath();c.arc(xx,yy-1.5,1.6,0,TAU);c.fill()}
  }
  for(const ox of [-230,-115,115,230]){
    c.strokeStyle='rgba(216,230,255,.34)';c.lineWidth=1.3;c.beginPath();
    c.moveTo(x+ox-34,deck+8);c.quadraticCurveTo(x+ox,deck-26,x+ox+34,deck+8);c.stroke();
  }
  c.restore();
}
function drawWheelArtwork(c){
    if(!ferrisArtwork.complete||!ferrisArtwork.naturalWidth)return;
    c.save();
    c.translate(WHEEL.x,WHEEL.y);
    c.rotate(wheelAng);
    // This is a transparent cutout made from the Ferris wheel pixels in the supplied illustration.
    c.drawImage(ferrisArtwork,-197,-193,400,400);
    c.restore();
}
function drawWorldBird(c){
    if(!birdArtwork.complete||!birdArtwork.naturalWidth)return;
    if(!birdState){
      const bob=Math.sin(t*1.35)*3.0;
      c.save();
      c.translate(0,bob);
      c.drawImage(birdArtwork,1300,60,200,160);
      c.restore();
      return;
    }
    const b=birdState,tt=t-b.t0;
    let x,y,angle=0,scale=1;
    if(b.phase==='in'){
      const u=clamp(tt/b.dur),e=eio(u);
      x=lerp(b.from.x,LAMP.x,e)+Math.sin(u*Math.PI)*-42;
      y=lerp(b.from.y,LAMP.top-54,e)-Math.sin(u*Math.PI)*68;
      angle=-.035+Math.sin(tt*7)*.025;
      if(u>=1){b.phase='perch';b.t1=t}
    }else if(b.phase==='perch'){
      x=LAMP.x;y=LAMP.top-54+Math.sin(t*1.8)*1.6;
      angle=Math.sin(t*1.3)*.018;
    }else{
      const u=clamp((t-b.t2)/3.6),e=eio(u);
      x=LAMP.x-e*430;y=LAMP.top-54-e*360-Math.sin(u*8)*26;
      angle=-.1-e*.12;
      if(u>=1){birdState=null;return}
    }
    c.save();c.translate(x,y);c.rotate(angle);
    c.drawImage(birdArtwork,-100,-80,200,160);
    c.restore();
}
function drawAmbient(c){
    const pts=[
      [110,105,1.5],[330,500,1.2],[580,105,1.1],[760,470,1.3],[920,95,1.1],
      [1190,105,1.2],[1520,250,1.3],[1450,460,1.2],[680,770,1.1],[1110,855,1.2]
    ];
    c.save();c.globalCompositeOperation='lighter';
    for(let i=0;i<pts.length;i++){
      const [x,y,r]=pts[i],a=.18+.36*(.5+.5*Math.sin(t*1.2+i*1.7));
      c.fillStyle=`rgba(235,242,255,${a})`;c.beginPath();c.arc(x+Math.sin(t*.2+i)*2,y+Math.cos(t*.17+i)*2,r,0,TAU);c.fill();
    }
    c.restore();
}
function drawScene(dt){
    sx.setTransform(1,0,0,1,0,0);sx.clearRect(0,0,sc.width,sc.height);
    const gateScene = mode==='gate' || (mode==='cine' && !worldSceneActive);
    // On a phone, the opening canvas uses the clean environment plate and
    // the HTML gate supplies readable title, navigation and intro text.
    // Desktop keeps the original fully-composed poster artwork.
    const phoneGate = gateScene && isCompactPhoneLandscape();
    const baseArtwork = gateScene && !phoneGate ? gateArtwork : parkIllustration;
    if(W/H<1.1 && gateScene && baseArtwork.complete&&baseArtwork.naturalWidth){
      sx.setTransform(DPR,0,0,DPR,0,0);sx.filter='blur(22px) brightness(.42)';
      sx.drawImage(baseArtwork,-32,-32,W+64,H+64);sx.filter='none';
      sx.fillStyle='rgba(3,5,16,.18)';sx.fillRect(0,0,W,H);
    }
    const k=DPR*S,tx=DPR*(W/2-(cam.x+camOff.x)*S),ty=DPR*(H/2-(cam.y+camOff.y)*S);
    sx.setTransform(k,0,0,k,tx,ty);
    if(baseArtwork.complete&&baseArtwork.naturalWidth){
      sx.drawImage(baseArtwork,0,0,WORLD_W,WORLD_H);
    }else{
      sx.fillStyle='#080b1c';sx.fillRect(0,0,WORLD_W,WORLD_H);
    }
    // The gate is the exact supplied poster image. After ENTER WORLD, the poster is
    // replaced by a clean environment plate and the original extracted sprites move.
    if(!gateScene){
      drawWheelFoundation(sx);
      drawWheelArtwork(sx);
      drawPeople(sx,true);drawPeople(sx,false);
      drawWorldBird(sx);
    }
    drawAmbient(sx);
    for(let i=ripples.length-1;i>=0;i--){
      const r=ripples[i],a=(t-r.t0)/r.dur;
      if(a>=1){ripples.splice(i,1);continue}
      const rad=28+a*r.max;
      sx.strokeStyle=`rgba(${r.col},${(1-a)*.62})`;sx.lineWidth=1.35;
      sx.beginPath();sx.ellipse(r.x,r.y,rad,rad*.28,0,0,TAU);sx.stroke();
      sx.strokeStyle=`rgba(${r.col},${(1-a)*.28})`;
      sx.beginPath();sx.ellipse(r.x,r.y,rad*.62,rad*.16,0,0,TAU);sx.stroke();
    }
    cx.setTransform(1,0,0,1,0,0);cx.clearRect(0,0,cv.width,cv.height);
    cx.drawImage(sc,0,0);
}
/* ════════ 사운드 ════════ */
let AC=null,master,rev,anl,anData,musicGain,au=null,auSrcOK=false;
function initAudio(){
    if(AC){AC.state==='suspended'&&AC.resume().catch(()=>{});return}
    try{AC=new(window.AudioContext||window.webkitAudioContext)();if(AC.state==='suspended')AC.resume().catch(()=>{})}catch(e){return}
    master=AC.createGain();master.gain.value=.9;anl=AC.createAnalyser();anl.fftSize=256;anData=new Uint8Array(anl.frequencyBinCount);master.connect(anl);anl.connect(AC.destination);
    const len=AC.sampleRate*3.4,buf=AC.createBuffer(2,len,AC.sampleRate);for(let c=0;c<2;c++){const d=buf.getChannelData(c);for(let i=0;i<len;i++)d[i]=(Math.random()*2-1)*Math.pow(1-i/len,2.7)}
    rev=AC.createConvolver();rev.buffer=buf;const rg=AC.createGain();rg.gain.value=.6;rev.connect(rg);rg.connect(master);
    au=new Audio();au.preload='auto';au.loop=false;
    if(/^https?:/.test(location.protocol)){try{const src=AC.createMediaElementSource(au);musicGain=AC.createGain();musicGain.gain.value=1;src.connect(musicGain);musicGain.connect(master);auSrcOK=true}catch(e){}}
    au.addEventListener('ended',()=>nextTrack());
}
function chime(f,vol=.07,dur=2.4,when=0,type='sine'){
    if(!AC||muted)return;const s=AC.currentTime+when,o=AC.createOscillator(),o2=AC.createOscillator(),g=AC.createGain();
    o.type=type;o.frequency.value=f;o2.type='sine';o2.frequency.value=f*2.01;const g2=AC.createGain();g2.gain.value=.3;
    g.gain.setValueAtTime(0,s);g.gain.linearRampToValueAtTime(vol,s+.015);g.gain.exponentialRampToValueAtTime(.0004,s+dur);
    o.connect(g);o2.connect(g2);g2.connect(g);g.connect(master);g.connect(rev);o.start(s);o2.start(s);o.stop(s+dur+.1);o2.stop(s+dur+.1)}
const PENTA=[261.63,293.66,329.63,392,440,523.25,587.33,659.25,783.99,880];
const chimeSeq=()=>[0,2,4,5,7,9].forEach((n,i)=>chime(PENTA[n],.05,3.2,i*.22));

/* ════════ MUSIC ROOM · 실제 플레이리스트 ════════ */
let muted=false,cur=0,playing=false,genG=null,genT=[],genOsc=[],ytP=null,ytReady=false,ytPend=null;
const tracks=[
  {...CONFIG.THEME_SONG,type:'file',durationLabel:'2:59'},
  {title:'Blue Morpho · Winged Light',artist:'Original ambient score · Generative',type:'gen',mood:0},
  {title:'Comb Jelly · Bioluminescent Drift',artist:'Original ambient score · Generative',type:'gen',mood:1},
  {title:'Orbit of Tomorrow',artist:'Original ambient score · Generative',type:'gen',mood:2},
  {title:'After the Question',artist:'Original ambient score · Generative',type:'gen',mood:3},
  ...CONFIG.YOUTUBE.map(y=>({type:'yt',vid:y.id,title:y.title||'YouTube',artist:y.artist||'YouTube'}))
];
const fmt=s=>Number.isFinite(s)?Math.floor(s/60)+':'+String(Math.floor(s%60)).padStart(2,'0'):'LIVE';
const escHTML=value=>String(value??'').replace(/[&<>\"']/g,ch=>({'&':'&amp;','<':'&lt;','>':'&gt;','\"':'&quot;',"'":'&#39;'}[ch]));
function stopGen(){
    genT.forEach(clearInterval);genT=[];
    if(AC){for(const node of genOsc){try{node.stop()}catch(e){}try{node.disconnect()}catch(e){}}}genOsc=[];
    if(genG&&AC){const g=genG;g.gain.cancelScheduledValues(AC.currentTime);g.gain.setTargetAtTime(0,AC.currentTime,.55);setTimeout(()=>{try{g.disconnect()}catch(e){}},2600);genG=null}
}
function startGen(mood){
    if(!AC)return;
    stopGen();
    const palettes=[
      {root:146.83,chords:[[0,7,12,16],[-2,5,9,12],[-4,3,7,10],[-5,2,7,12]],wave:'sine',filter:980,plucks:[0,2,4,7,9,12]},
      {root:164.81,chords:[[0,5,9,14],[-3,4,7,12],[-5,2,9,14],[-7,0,5,11]],wave:'triangle',filter:1450,plucks:[0,3,5,7,10,14]},
      {root:130.81,chords:[[0,7,12,19],[-5,2,7,14],[-3,4,9,16],[-7,0,5,12]],wave:'sine',filter:760,plucks:[0,2,5,7,9,12,14]},
      {root:196,chords:[[0,4,7,11],[-2,5,9,14],[-5,2,7,12],[-7,0,4,9]],wave:'triangle',filter:1180,plucks:[0,4,7,9,11,14]}
    ];
    const cfg=palettes[mood%palettes.length];
    genG=AC.createGain();genG.gain.value=.0001;genG.gain.setTargetAtTime(muted?0:.38,AC.currentTime,1.5);genG.connect(master);genG.connect(rev);
    const low=AC.createOscillator(),lowF=AC.createBiquadFilter(),lowG=AC.createGain();
    low.type='sine';low.frequency.value=cfg.root/2;lowF.type='lowpass';lowF.frequency.value=180;lowG.gain.value=.045;low.connect(lowF);lowF.connect(lowG);lowG.connect(genG);low.start();genOsc.push(low);
    let ci=0;
    const pad=()=>{
      if(!AC||!genG)return;
      const chord=cfg.chords[ci++%cfg.chords.length],st=AC.currentTime;
      chord.forEach((semi,j)=>{
        const osc=AC.createOscillator(),filter=AC.createBiquadFilter(),gain=AC.createGain(),pan=AC.createStereoPanner?AC.createStereoPanner():null;
        osc.type=cfg.wave;osc.frequency.value=cfg.root*Math.pow(2,semi/12);osc.detune.value=rnd(-7,7);
        filter.type='lowpass';filter.frequency.value=cfg.filter+j*90;filter.Q.value=.35;
        gain.gain.setValueAtTime(.0001,st);gain.gain.linearRampToValueAtTime(.032,st+2.3);gain.gain.setTargetAtTime(.0001,st+8.2,1.1);
        osc.connect(filter);filter.connect(gain);if(pan){pan.pan.value=(j-(chord.length-1)/2)*.24;gain.connect(pan);pan.connect(genG)}else gain.connect(genG);
        osc.start(st);osc.stop(st+12.5);genOsc.push(osc);
      });
    };
    const bell=()=>{
      if(!AC||!genG)return;
      const semi=cfg.plucks[Math.floor(Math.random()*cfg.plucks.length)],freq=cfg.root*2*Math.pow(2,semi/12),st=AC.currentTime;
      const osc=AC.createOscillator(),g=AC.createGain(),filter=AC.createBiquadFilter();osc.type='sine';osc.frequency.value=freq;
      filter.type='lowpass';filter.frequency.value=3600;g.gain.setValueAtTime(.0001,st);g.gain.linearRampToValueAtTime(.052,st+.025);g.gain.exponentialRampToValueAtTime(.0001,st+3.8);
      osc.connect(filter);filter.connect(g);g.connect(genG);osc.start(st);osc.stop(st+3.9);genOsc.push(osc);
    };
    pad();genT.push(setInterval(pad, mood===1?9200:7800),setInterval(()=>{if(Math.random()<(mood===2?.58:.82))bell()},mood===0?1800:2200));
}
function ytLoad(){
    if(ytP||window._ytLoading)return;window._ytLoading=1;
    const box=document.createElement('div');box.id='ytbox';box.innerHTML='<div id="ytp"></div>';document.body.append(box);
    window.onYouTubeIframeAPIReady=()=>{
      ytP=new YT.Player('ytp',{height:'200',width:'200',playerVars:{playsinline:1,controls:0,rel:0},events:{
        onReady:()=>{ytReady=true;if(ytPend){ytP.loadVideoById(ytPend);ytPend=null;if(!muted)ytP.setVolume(72);else ytP.mute()}},
        onStateChange:e=>{if(e.data===0)nextTrack()},
        onError:()=>{setPlaying(false);toast('이 YouTube 영상은 재생할 수 없어요. 다른 링크를 선택해 주세요.')}
      }});
    };
    const api=document.createElement('script');api.src='https://www.youtube.com/iframe_api';document.head.append(api);
}
function setPlaying(v){
    playing=!!v;document.body.classList.toggle('playing',playing);
    const icon=$('#ppI');if(icon)icon.innerHTML=playing?'<path d="M7 5h4v14H7zM13 5h4v14h-4z"/>':'<path d="M8 5v14l11-7z"/>';
    const hit=document.querySelector('#artHotspots [data-action="play"]');
    if(hit){hit.classList.toggle('is-playing',playing);hit.setAttribute('aria-pressed',String(playing));hit.title=playing?'테마곡 일시정지':'테마곡 재생'}
    if(typeof renderRec==='function' && $('#q'))renderRec();
    updateWorldPlayer();
}
function renderRec(){
    const tr=tracks[cur]||tracks[0],next=tracks[(cur+1)%tracks.length];
    $('#tTitle').textContent=tr.title;$('#tArt').textContent=tr.artist;
    updateWorldPlayer();
    $('#tNext').textContent='NEXT · '+(next?next.title:'—');
    $('#q').innerHTML=tracks.map((x,i)=>`<li data-i="${i}" class="${i===cur?'cur':''}" role="button" tabindex="0" aria-label="${escHTML(x.title)} 재생"><b>${String(i+1).padStart(2,'0')}</b><span>${escHTML(x.title)}</span><em>${i===cur?(playing?'PLAYING':'SELECTED'):i===(cur+1)%tracks.length?'NEXT':x.type==='yt'?'YT':x.type==='gen'?'AMBIENT':''}</em></li>`).join('');
    $$('#q li').forEach(li=>{
      const choose=()=>playTrack(Number(li.dataset.i),true);li.onclick=choose;li.onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();choose()}};
    });
}
function stopAll(){if(au)au.pause();stopGen();ytPend=null;if(ytP&&ytReady&&ytP.pauseVideo)try{ytP.pauseVideo()}catch(e){}}
function playTrack(i,fromUser=true){
    if(!tracks.length)return;initAudio();stopAll();cur=(i+tracks.length)%tracks.length;const tr=tracks[cur];renderRec();
    if(tr.type==='file'){
      if(!au){au=new Audio();au.preload='auto';au.addEventListener('ended',()=>nextTrack())}
      au.src=tr.src;au.loop=false;au.muted=muted;au.volume=1;try{au.currentTime=0}catch(e){}
      const result=au.play();if(result&&result.then)result.then(()=>setPlaying(true)).catch(()=>{setPlaying(false);toast('음악을 재생할 수 없어요. theme.mp3 파일이 함께 있는지 확인해 주세요.')});else setPlaying(true);
    }else if(tr.type==='gen'){
      if(!AC){setPlaying(false);toast('이 브라우저에서는 Web Audio를 지원하지 않아요.');return}
      startGen(tr.mood);setPlaying(true);
    }else{
      ytLoad();if(ytReady){ytP.loadVideoById(tr.vid);if(muted)ytP.mute();else ytP.setVolume(72)}else ytPend=tr.vid;setPlaying(true);
    }
    renderRec();
}
function nextTrack(){playTrack(cur+1,true)}
function prevTrack(){playTrack(cur-1,true)}
const startMusic=()=>{if(!playing)playTrack(cur,true)};
function togglePlay(){
    initAudio();
    if(playing){stopAll();setPlaying(false);renderRec();return}
    const tr=tracks[cur];
    if(tr.type==='file'&&au&&au.src){if(Number.isFinite(au.duration)&&au.currentTime>=au.duration-.15)au.currentTime=0;const p=au.play();if(p&&p.then)p.then(()=>setPlaying(true)).catch(()=>playTrack(cur,true));else setPlaying(true)}
    else if(tr.type==='yt'&&ytReady&&ytP){ytP.playVideo();setPlaying(true)}
    else playTrack(cur,true);
    renderRec();
}
function setProgress(f){
    f=clamp(f);const tr=tracks[cur];
    if(tr.type==='file'&&au&&Number.isFinite(au.duration)&&au.duration>0)au.currentTime=f*au.duration;
    else if(tr.type==='yt'&&ytReady&&ytP&&ytP.getDuration){try{ytP.seekTo(f*ytP.getDuration(),true)}catch(e){}}
}
function updateProgress(){
    const tr=tracks[cur];let progress=0,current=0,duration=0;
    if(tr.type==='file'&&au){current=au.currentTime||0;duration=au.duration||0;progress=duration?current/duration:0}
    else if(tr.type==='yt'&&ytReady&&ytP&&ytP.getCurrentTime){try{current=ytP.getCurrentTime();duration=ytP.getDuration();progress=duration?current/duration:0}catch(e){}}
    else if(tr.type==='gen'){progress=(performance.now()/240000)%1;current=0;duration=Infinity}
    $('#tBar i').style.width=(progress*100)+'%';$('#tBar').setAttribute('aria-valuenow',String(Math.round(progress*100)));
    const wp=$('#wpProgress i');if(wp)wp.style.width=(progress*100)+'%';if($('#wpProgress'))$('#wpProgress').setAttribute('aria-valuenow',String(Math.round(progress*100)));
    $('#tCur').textContent=tr.type==='gen'?'LIVE':fmt(current);$('#tDur').textContent=tr.type==='gen'?'∞':fmt(duration);
}
setInterval(updateProgress,250);
$('#tBar').addEventListener('pointerdown',e=>{const r=e.currentTarget.getBoundingClientRect();setProgress((e.clientX-r.left)/r.width)});
$('#tBar').addEventListener('keydown',e=>{if(e.key==='ArrowLeft'||e.key==='ArrowRight'){e.preventDefault();const tr=tracks[cur];if(tr.type==='file'&&au&&Number.isFinite(au.duration))setProgress((au.currentTime+(e.key==='ArrowRight'?5:-5))/au.duration);else if(tr.type==='yt'&&ytReady&&ytP){ytP.seekTo(ytP.getCurrentTime()+(e.key==='ArrowRight'?5:-5),true)}}});
$('#pp').onclick=togglePlay;$('#bNext').onclick=nextTrack;$('#bPrev').onclick=prevTrack;

/* Persistent world player controls. The mini player is visible while exploring;
   the full listening-room panel opens only when PLAYLIST is selected. */
function updateWorldPlayer(){
  const title=$('#wpTitle'),artist=$('#wpArtist'),play=$('#wpPlay');
  if(!title||!artist||!play||!tracks.length)return;
  const tr=tracks[cur]||tracks[0];
  title.textContent=tr.title;artist.textContent=tr.artist;
  play.textContent=playing?'Ⅱ':'▶';play.setAttribute('aria-label',playing?'일시정지':'재생');
  $('#worldPlayer')?.classList.toggle('is-playing',playing);
}
$('#wpPrev')?.addEventListener('click',prevTrack);
$('#wpPlay')?.addEventListener('click',togglePlay);
$('#wpNext')?.addEventListener('click',nextTrack);
$('#wpPlaylist')?.addEventListener('click',()=>openMusicFromArtwork(true,false));
$('#wpProgress')?.addEventListener('pointerdown',e=>{
  const r=e.currentTarget.getBoundingClientRect();setProgress((e.clientX-r.left)/Math.max(1,r.width));
});
$('#wpProgress')?.addEventListener('keydown',e=>{
  if(e.key==='ArrowLeft'||e.key==='ArrowRight'){
    e.preventDefault();const step=e.key==='ArrowRight'?5:-5,tr=tracks[cur];
    if(tr.type==='file'&&au&&Number.isFinite(au.duration))setProgress((au.currentTime+step)/au.duration);
    else if(tr.type==='yt'&&ytReady&&ytP)try{ytP.seekTo(ytP.getCurrentTime()+step,true)}catch(_){}
  }
});

function closeMusicPanel(){
  $('#rec').classList.remove('open','min');document.body.classList.remove('playlist-gate-open');$('#recTog').textContent='◂';
}
$('#recTog').onclick=()=>{
  if(document.body.classList.contains('playlist-gate-open')){closeMusicPanel();return}
  const rec=$('#rec');rec.classList.toggle('min');$('#recTog').textContent=rec.classList.contains('min')?'▸':'◂';
};
$('#recClose').onclick=closeMusicPanel;
$('#yt').onsubmit=e=>{
  e.preventDefault();const value=$('#ytIn').value.trim(),m=value.match(/(?:v=|youtu\.be\/|embed\/|shorts\/)([\w-]{11})/);
  if(!m){toast('유튜브 영상 링크를 확인해 주세요.');return}
  if(tracks.some(x=>x.type==='yt'&&x.vid===m[1])){toast('이미 플레이리스트에 있는 곡이에요.');return}
  const tr={type:'yt',vid:m[1],title:'YouTube · '+m[1],artist:'추가한 영상'};tracks.push(tr);$('#ytIn').value='';renderRec();
  fetch('https://noembed.com/embed?url='+encodeURIComponent('https://www.youtube.com/watch?v='+m[1])).then(r=>r.json()).then(j=>{if(j.title){tr.title=j.title;tr.artist=j.author_name||'YouTube';renderRec();if(tracks[cur]===tr){$('#tTitle').textContent=tr.title;$('#tArt').textContent=tr.artist}}}).catch(()=>{});
  toast('플레이리스트에 곡을 추가했어요.');playTrack(tracks.length-1,true);
};
$('#musicBtn').onclick=()=>openMusicFromArtwork(true,false);
$('#muteBtn').onclick=()=>{
  muted=!muted;initAudio();if(master)master.gain.setTargetAtTime(muted?0:.9,AC.currentTime,.1);if(au)au.muted=muted;
  if(ytReady&&ytP)try{muted?ytP.mute():ytP.unMute()}catch(e){}
  $('#muteTxt').textContent=muted?'소리 켜기':'소리 끄기';$('#mwave').style.opacity=muted?0:1;
};
renderRec();
/* ════════ 토스트·말풍선·캡션 ════════ */
function floatText(txt,x,y,cls='bubble'){const d=document.createElement('div');d.className=cls;d.textContent=txt;d.style.left=x+'px';d.style.top=y+'px';document.body.append(d);setTimeout(()=>d.remove(),4800)}
function toast(msg){floatText(msg,W/2-80,H*.3)}
async function story(lines,gap=3600){const box=$('#story');box.innerHTML='';for(const l of lines){const p=document.createElement('p');p.innerHTML=l;box.append(p);await sleep(60);p.classList.add('on');await sleep(gap);p.classList.remove('on');await sleep(1200);p.remove()}}

/* ════════ 카메라 ════════ */
function camTween(to,dur,ease=eio){return new Promise(res=>{tw={from:{x:cam.x,y:cam.y,z:cam.z},to:{x:to.x??cam.x,y:to.y??cam.y,z:to.z??cam.z},t0:performance.now()/1000,dur,ease,res}})}
const camSet=o=>{Object.assign(cam,o);Object.assign(camT,o);tw=null};
function setMode(m){mode=m;document.body.classList.toggle('mode-gate',m==='gate');document.body.classList.toggle('mode-cine',m==='cine');document.body.classList.toggle('mode-world',m!=='gate'&&m!=='cine');document.body.classList.toggle('locked',m!=='free')}

/* ════════ 전시 HUD · 서울 시각 ════════ */
const siteClockEl=$('#siteClock'),siteDateEl=$('#siteDate');
const seoulTimeFormat=new Intl.DateTimeFormat('en-GB',{timeZone:'Asia/Seoul',hour:'2-digit',minute:'2-digit',second:'2-digit',hourCycle:'h23'});
const seoulDateFormat=new Intl.DateTimeFormat('en-CA',{timeZone:'Asia/Seoul',year:'numeric',month:'2-digit',day:'2-digit',weekday:'short'});
function updateExhibitionClock(){
    const now=new Date();
    if(siteClockEl){siteClockEl.textContent=seoulTimeFormat.format(now);siteClockEl.dateTime=now.toISOString();}
    if(siteDateEl){const p=seoulDateFormat.formatToParts(now);const v=Object.fromEntries(p.map(x=>[x.type,x.value]));siteDateEl.textContent=`${v.year}.${v.month}.${v.day} ${String(v.weekday||'').toUpperCase()}`;}
}
updateExhibitionClock();setInterval(updateExhibitionClock,1000);
const fullscreenBtn=$('#fullscreenBtn'),fullscreenLabel=$('#fullscreenLabel');
function syncFullscreenLabel(){if(fullscreenLabel)fullscreenLabel.textContent=document.fullscreenElement?'EXIT FULL VIEW':'FULL VIEW';}
if(fullscreenBtn){
    fullscreenBtn.addEventListener('click',async()=>{
      try{
        if(document.fullscreenElement) await document.exitFullscreen();
        else if(document.documentElement.requestFullscreen) await document.documentElement.requestFullscreen();
        else {toast('이 브라우저에서는 전체 화면 전환을 지원하지 않아요.');return;}
      }catch(_){toast('브라우저 설정에서 전체 화면 전환을 허용해 주세요.');}
      syncFullscreenLabel();
    });
    document.addEventListener('fullscreenchange',syncFullscreenLabel);
}


/* ════════ 모바일 가로 화면 안내 ════════
   CSS pointer media queries alone are unreliable in some mobile browsers.
   Detect mobile devices in JS and track both viewport and screen orientation. */
const orientationPrompt=$('#orientationPrompt');
const mobileDeviceLike=()=>{
  const ua=navigator.userAgent||'';
  const uaMobile=/Android|iPhone|iPad|iPod|Mobile|Windows Phone/i.test(ua);
  const touchDevice=(navigator.maxTouchPoints||0)>0 || !!window.matchMedia?.('(pointer: coarse)').matches;
  const sw=window.screen?.width||window.innerWidth, sh=window.screen?.height||window.innerHeight;
  const shortSide=Math.min(sw,sh);
  return uaMobile || (touchDevice && shortSide<=1100);
};
function updateOrientationPrompt(){
  const vw=window.visualViewport?.width||window.innerWidth;
  const vh=window.visualViewport?.height||window.innerHeight;
  // The live viewport is more reliable than ScreenOrientation.type on
  // some mobile browsers, which can briefly retain the previous value.
  const mediaPortrait=!!window.matchMedia?.('(orientation: portrait)').matches;
  const portrait = Math.abs(vw-vh) > 24 ? vh > vw : mediaPortrait;
  const isMobile=mobileDeviceLike();
  const show=isMobile && portrait;
  document.body.classList.toggle('phone-landscape',isMobile && !portrait);
  if(orientationPrompt){
    orientationPrompt.classList.toggle('show',show);
    orientationPrompt.setAttribute('aria-hidden',String(!show));
  }
  document.body.classList.toggle('orientation-required',show);
}
updateOrientationPrompt();
window.addEventListener('resize',updateOrientationPrompt,{passive:true});
window.addEventListener('orientationchange',()=>setTimeout(updateOrientationPrompt,220),{passive:true});
window.visualViewport?.addEventListener('resize',updateOrientationPrompt,{passive:true});
window.screen?.orientation?.addEventListener?.('change',()=>setTimeout(updateOrientationPrompt,220));

/* ════════ 입장 연출 ════════ */
let boostT=1;
async function enterWorld(goId){
    if(mode!=='gate')return;
    closeMusicPanel();worldSceneActive=false;setMode('cine');initAudio();startMusic();chimeSeq();boostT=9;
    const entry=$('#entrySequence'),stage=$('#entryStage'),caption=$('#entryCaption'),fill=$('#entryProgressFill'),percent=$('#entryPercent');
    const setEntry=(label,desc,value)=>{
      if(stage)stage.textContent=label;
      if(caption)caption.textContent=desc;
      if(fill)fill.style.width=value+'%';
      if(percent)percent.textContent=String(value).padStart(2,'0')+'%';
    };
    if(entry){entry.classList.add('show');entry.setAttribute('aria-hidden','false');}
    setEntry('ALIGNING THE GATE','잠시, 세계의 파동에 귀를 기울여 주세요.',8);

    // 1) A slower approach gives the illustrated Ferris wheel time to become the portal.
    await camTween({x:WHEEL.x+10,y:WHEEL.y,z:2.35},2.75,t=>t*t*(3-2*t));
    setEntry('PORTAL RESONANCE','흩어진 빛이 하나의 통로로 모이고 있습니다.',29);
    await sleep(900);

    // 2) The portal opens gradually before the scene changes beneath the light.
    const fl=$('#flash');fl.className='on';chime(110,.2,5,0);chime(220,.12,5,.1);
    setEntry('CROSSING THE THRESHOLD','빛의 문 너머로, 새로운 풍경이 이어집니다.',48);
    await sleep(1050);
    worldSceneActive=true;
    camSet({x:WHEEL.x+10,y:WHEEL.y,z:1.62});
    boostT=1.15;
    fl.className='fade';

    // 3) Travel through the gate and reveal the full crystal park at a measured pace.
    setEntry('THE WORLD IS UNFOLDING','질문의 잔향이 머무는 장소를 천천히 보여드립니다.',67);
    await camTween({x:836,y:470,z:1.0},4.65,eio);

    // 4) A quiet settling movement completes the arrival instead of cutting straight to play.
    setEntry('ARRIVING IN THE WORLD','당신의 속도로 이 세계를 둘러보세요.',88);
    await camTween({x:836,y:470,z:.94},1.8,eout);
    camSet({x:836,y:470,z:1.0});
    setMode('free');
    setEntry('WORLD SYSTEM ONLINE','이제, 빛나는 장소를 선택해 보세요.',100);
    await sleep(650);
    if(entry){entry.classList.remove('show');entry.setAttribute('aria-hidden','true');}
    await sleep(550);
    fl.className='';

    const st=story([
      '<small>THE RESONANCE OF QUESTIONS</small>이곳은 이지유의 기말 아이디어 《질문의 잔향》에서 태어난 세계입니다.',
      '세계는 대답하지 않지만, 우리는 계속 질문한다.',
      '빛나는 장소를 선택해 기록을 읽어 보세요.<br><small style="margin-top:12px;margin-bottom:0">DRAG · ARROW KEYS · CLICK</small>'
    ],2200);
    await st;
    if(goId)openStation(goId);
}
async function goHome(){
    if(mode==='gate')return;const fl=$('#flash');fl.className='on';await sleep(850);
    closeBookNow();$('#echo').classList.remove('show');$('#sky').classList.remove('show');$('#story').innerHTML='';birdState=null;
    closeMusicPanel();stopAll();setPlaying(false);worldSceneActive=false;
    setMode('gate');camSet({...GATE_CAM,x:W/H<1.1?420:GATE_CAM.x});boostT=1;
    fl.className='fade';setTimeout(()=>fl.className='',2200);
}
$('#enterBtn').onclick=()=>enterWorld();
$$('.gnav button').forEach(b=>b.onclick=()=>enterWorld(b.dataset.go||null));
$('#homeBtn').onclick=goHome;

/* ════════ 정거장 · 라벨 · 독 ════════ */
const SHORT={gate:'입구',artist:'작가',letter:'편지',work:'작품',philo:'철학',journey:'여정',making:'제작',echo:'잔향'};
const dock=$('#dock'),spotsEl=$('#spots');
ST.forEach((s,i)=>{
    const b=document.createElement('button');b.innerHTML=`<span class="g">${s.g}</span><span class="k">${SHORT[s.id]}</span>`;b.dataset.id=s.id;b.onclick=()=>openStation(s.id);dock.append(b);
    const sp=document.createElement('button');sp.className='spot';sp.dataset.id=s.id;sp.innerHTML=`<span class="ring">${s.g}</span><span class="nm">${s.ko}</span><span class="en">${s.en.toUpperCase()}</span>`;sp.onclick=()=>openStation(s.id);
    sp.onmouseenter=()=>{hotId=s.id;chime(PENTA[3+i%5],.03,1.4)};sp.onmouseleave=()=>{if(hotId===s.id)hotId=null};spotsEl.append(sp);s.el=sp;s.dk=b});
function updateLabels(){
    let near=null,nd=1e9;
    for(const s of ST){const x=sX(s.x),y=sY(s.ly);s.el.style.left=x+'px';s.el.style.top=y+'px';s.el.classList.toggle('off',x<-100||x>W+100||mode==='busy');s.el.classList.toggle('hot',hotId===s.id);
      const d=Math.abs(cam.x-s.x);if(d<nd){nd=d;near=s}}
    if(near&&near!==updateLabels.n){updateLabels.n=near;ST.forEach(s=>s.dk.classList.toggle('on',s===near))}
}
async function openStation(id,opts={}){
    if(mode!=='free')return;const s=ST.find(x=>x.id===id);setMode('busy');hotId=id;
    chime(PENTA[2],.05,2.5);chime(PENTA[5],.04,2.5,.12);
    const z=Math.min(s.tz,id==='philo'?.95:s.tz);
    await camTween({x:s.x,y:s.ty,z},1.8,eio);
    if(id==='echo')openEcho();else if(id==='letter')startLetter();else openBook(id,opts.page||0);
}
const backToFree=async(zoom=1.05)=>{hotId=null;setMode('free');camT.x=cam.x;camT.y=500;camT.z=zoom;camK=1.6;setTimeout(()=>camK=2.2,1800)};

/* ════════ 작품 기록 / 타이포그래피 패널 ════════ */
const BOOKS={
gate:{sec:'WELCOME · 입구',pages:[
`<h2><small>THE GATE · 입구</small>질문의 잔향,<br>그 안으로 걸어 들어온 당신에게</h2>
<p class="lead">이 세계는 고려대학교 디자인조형학부 26학번 이지유의 기말 아이디어 《질문의 잔향》(THE RESONANCE OF QUESTIONS)을 바탕으로 만들어졌습니다.</p>
<p>전시장에서 마주하게 될 미디어 작품을 보기 전에, 작품이 어떤 마음에서 시작되었고 무엇을 묻고 있는지를 먼저 걸어 보며 알아볼 수 있도록 하나의 작은 세계로 옮겨 놓았습니다.</p>
<div class="rule"></div>
<blockquote>인간은 끊임없이 세계에 질문을 던지지만, 세계는 언제나 명확한 답을 돌려주지는 않는다. 그럼에도 인간은 질문을 멈추지 않는다.</blockquote>
<p>이 한 문장이 작품의 모든 출발점입니다. 이 기록을 읽은 뒤 눈앞의 공원을 천천히 둘러보세요. 빛나는 표식마다 작품의 기록이 열립니다.</p>`,
`<h2><small>HOW TO WALK · 이 세계를 걷는 법</small>마음 가는 대로, 아무 곳이나 눌러 보세요</h2>
<div class="grid">
<div class="card"><b>DRAG · ARROW KEYS</b>화면을 끌거나 방향키(← →)로 공원을 탐험할 수 있어요.</div>
<div class="card"><b>GLOWING MARKS</b>빛나는 표식을 누르면 그곳의 이야기가 빛을 머금은 글자로 펼쳐집니다.</div>
<div class="card"><b>PEOPLE</b>거리를 걷는 사람들을 눌러 보세요. 마음속 질문을 중얼거립니다.</div>
<div class="card"><b>FLOOR · ORBS</b>반짝이는 바닥과 유리구슬을 눌러 보면 파동과 소리가 번집니다.</div>
<div class="card"><b>CAROUSEL</b>회전목마의 일곱 마리 말은 작품의 일곱 단계입니다.</div>
<div class="card"><b>RECORD</b>왼쪽의 레코드판에서 음악과 플레이리스트를 바꿀 수 있어요.</div>
</div>`,
`<h2><small>SUGGESTED ROUTE · 추천 순서</small>이 순서로 읽으면 가장 자연스럽습니다</h2>
<ul><li><b>작가</b> — 이 작품을 만든 사람</li><li><b>작가의 편지</b> — 하얀 새가 전해 주는 편지 한 통</li><li><b>작품 소개</b> — 왜, 무엇을 만들었는가</li><li><b>철학</b> — 카뮈의 부조리·반항·창조, 그리고 그 너머</li><li><b>제작 과정</b> — 질문이 작품이 되기까지</li><li><b>관람의 여정</b> — 관객이 거치게 될 일곱 단계</li><li><b>잔향의 호수</b> — 직접 질문을 남겨 보기</li></ul>
<p>순서는 정해져 있지 않습니다. 길을 잃어도 괜찮아요. 이 작품이 늘 그래 왔듯이.</p>`]},
artist:{sec:'ARTIST · 작가',pages:[
`<div style="text-align:center;padding-top:3vh"><h2 style="margin-bottom:0"><small>ARTIST PROFILE</small></h2><div class="big">JIYU LEE</div><div class="big" style="font-size:clamp(28px,3.6vw,52px);margin:.2em 0 .5em;letter-spacing:.3em">이지유 李祉侑</div><div class="rule"></div>
<dl class="meta" style="display:inline-grid;text-align:left"><dt>BORN</dt><dd>2007.11.01.</dd><dt>EDUCATION</dt><dd>고려대학교 디자인조형학부 26학번</dd><dt>WORK</dt><dd>《질문의 잔향》 THE RESONANCE OF QUESTIONS</dd></dl>
<p style="margin-top:1.4em;color:#5a4f82;font-size:.9em">다음 장부터 작가 소개가 이어집니다.</p></div>`,
`<h2><small>ARTIST PROFILE · 1</small>자기 자신을 향한 질문</h2>
<p class="lead">이지유(Jiyu Lee)는 인간의 내면과 존재의 불확실성, 욕망과 의지의 모순을 탐구하며 이를 감각적인 경험과 조형 언어로 확장하는 사람이다.</p>
<p>그녀의 작업은 자기 자신을 향한 질문에서 시작된다. 자신이 무엇을 원하는지, 왜 끊임없이 무언가를 갈망하는지, 아직 도래하지 않은 미래를 걱정하면서도 현재를 온전히 살아내지 못하는 이유는 무엇인지. 그녀는 인간의 욕망과 불안, 의지와 나약함이 서로 대립하는 것이 아니라 한 존재 안에 공존하는 모순이라고 바라본다. 특히 스스로를 이해하려는 과정에서 발견한 감정과 생각을 개인적인 경험에 가두지 않고, 인간이라는 존재가 공유하는 문제로 확장하는 데 관심을 둔다.</p>
<p>그녀는 철학적 사유를 수용하는 동시에 그것을 자신의 관점에서 다시 의심하고 해석한다. 기존의 사상이나 개념을 작업의 결론으로 삼기보다 자신의 경험과 충돌시키며 새로운 질문을 만들어 낸다. 존재의 의미, 자유와 선택, 미래에 대한 불안, 삶을 지속하게 하는 동기 등 실존적 주제는 그녀의 사유를 이루는 중요한 축이다. 그러나 그녀가 추구하는 것은 철학적 정답이나 일관된 세계관이라기보다, 하나의 생각을 끝까지 의심하고 그 과정에서 자신만의 관점을 발견하는 일에 가깝다.</p>`,
`<h2><small>ARTIST PROFILE · 2</small>보이지 않는 것에 형태를 주는 일</h2>
<p>이러한 사유는 감각적인 형태로 번역된다. 그녀는 언어만으로 전달하기 어려운 감정과 개념을 시각적 구조, 빛, 움직임, 소리, 공간과 같은 요소를 통해 탐구한다. 추상적인 생각을 구체적인 경험으로 전환하고, 보이지 않는 감정이 어떻게 감각되고 인식될 수 있는지 고민한다. 매체를 특정한 형식에 한정하기보다 개념에 적합한 표현 방식을 찾으려 하며, 디자인을 결과물의 형태를 만드는 기술을 넘어 생각과 감각 사이의 관계를 구성하는 과정으로 이해한다.</p>
<div class="rule"></div>
<p>그녀의 미학적 관심은 유한하고 연약한 존재가 드러내는 아름다움과도 맞닿아 있다. 푸른모르포나비와 빗해파리처럼 짧거나 불안정한 생을 살아가면서도 고유한 빛을 드러내는 존재들에 주목한다. 그녀에게 아름다움은 반드시 영원하거나 완전한 상태에 머물러야 하는 것이 아니다. 사라질 수밖에 없다는 사실과 그럼에도 계속 살아가려는 움직임, 그 사이에서 잠시 드러나는 빛에 의미를 둔다. 차갑고 절제된 색채와 구조적인 형태에 대한 선호 역시 이러한 관심과 연결되지만, 시각적 아름다움 자체가 작업의 최종 목적은 아니다. 그 아름다움이 어떤 감각과 생각을 불러일으키는지가 더 중요하다.</p>`,
`<h2><small>ARTIST PROFILE · 3</small>작품은 관객과 함께 완성되는 환경</h2>
<p>또한 그녀는 관객을 완성된 결과물을 수동적으로 받아들이는 존재로만 바라보지 않는다. 작품과 관객 사이에서 발생하는 경험과 해석, 참여에 관심을 두며 관객의 개입이 작품의 의미를 변화시키는 가능성을 탐구한다. 작품은 작가의 생각을 일방적으로 전달하는 매체라기보다 관객의 감각과 기억, 각자의 질문이 개입하면서 새로운 의미를 형성하는 하나의 환경이 될 수 있다고 본다.</p>
<div class="rule"></div>
<p>그녀의 창작은 특정한 매체나 형식에 고정되기보다, 인간과 세계를 바라보는 관점을 끊임없이 질문하고 새로운 감각적 언어로 탐색하는 과정에 놓여 있다. 이지유는 자기 자신에게서 출발한 사유를 인간과 세계로 확장하며, 보이지 않는 것에 형태를 부여하고 익숙한 감각에 새로운 질문을 남기는 작업을 이어간다.</p>
<p style="text-align:right;font-family:var(--serif);font-size:1.5em;margin-top:1.2em;color:#2c2457">Jiyu Lee</p>
<p style="text-align:center"><button class="btn" data-act="letter">✉ 작가의 편지 받아 보기</button></p>`]},
work:{sec:'THE WORK · 작품 소개',pages:[
`<h2><small>THE WORK · 한눈에 보기</small>《질문의 잔향》<br><span style="font-size:.55em;letter-spacing:.12em">THE RESONANCE OF QUESTIONS</span></h2>
<p class="lead">관객이 웹사이트에 질문을 입력하면, 그 문장의 의미와 정서가 분석되어 고유한 소리와 시각적 파동으로 변환되는 인터랙티브 미디어 작품입니다.</p>
<div class="grid">
<div class="card"><b>MEDIUM</b>디지털 아트 · 제너레이티브 아트 · 사운드 (웹 기반 인터랙션)</div>
<div class="card"><b>HOW</b>질문 입력 → 분석 → 파동과 소리의 생성 → 잔향 → 새로운 질문</div>
<div class="card"><b>KEY IDEA</b>파동은 질문에 대한 정답이 아닌, 하나의 감각적 응답으로 존재한다.</div>
<div class="card"><b>PHILOSOPHY</b>알베르 카뮈의 부조리 철학 — 부조리 · 반항 · 창조</div>
</div>
<p>답을 주지 않는 작품. 대신 당신의 질문이 만든 모양을 함께 바라보게 하는 작품입니다.</p>`,
`<h2><small>WHY · 왜 만들게 되었는가 ①</small>하나의 물음에서 시작했습니다</h2>
<blockquote>음파를 작품으로 어떻게 나타낼 수 있을까?</blockquote>
<p>작가의 노트는 이 물음으로 시작합니다. 소리의 파동을 눈에 보이는 작품으로 만들 수 있을까. 그렇다면 소리가 끊기고 이어지는 성질, 즉 <b>끊김과 끊기지 않음</b>은 무엇과 연결될 수 있을까. 음파를 카뮈와 연결지어야 할까, 연결짓는다면 어떻게 해야 할까.</p>
<p>이런 고민 끝에 작가는 소리를 가장 직접적으로 시각화할 수 있는 방법으로 디지털 아트, 그중에서도 제너레이티브 아트를 택했습니다.</p>
<div class="rule"></div>
<p>그리고 이 물음은 곧 더 큰 질문으로 번졌습니다. <b>인간은 삶의 의미와 존재의 이유를 끊임없이 질문하지만, 모든 질문에 명확한 답이 주어지는 것은 아니다.</b> 이 간극을 음파라는 감각적 매체로 보여 줄 수 있지 않을까 하는 생각이었습니다.</p>`,
`<h2><small>WHY · 왜 만들게 되었는가 ②</small>왜 하필 ‘음파’였을까</h2>
<p>작가가 음파에 끌린 이유는 그것이 <b>끊김과 지속, 소멸과 생성이 공존하는 과정</b>이기 때문입니다. 소리는 울리는 순간 사라지기 시작하지만, 잔향이 되어 한동안 남습니다.</p>
<div class="grid">
<div class="card"><b>01 · 정답이 아닌 응답</b>생성된 파동은 질문에 대한 정답이 아니라 하나의 감각적 응답으로 존재합니다.</div>
<div class="card"><b>02 · 사라지지 않는 흔적</b>파동은 즉시 소멸하지 않고 잔향과 흔적으로 남아, 이후에 입력되는 질문과 겹쳐집니다.</div>
<div class="card"><b>03 · 명확한 답이 없어도</b>답을 얻지 못해도 끊임없이 질문하고 새로운 형태를 만드는 인간의 행위를 담고자 했습니다.</div>
</div>`,
`<h2><small>WHY · 왜 만들게 되었는가 ③</small>하나의 챕터가 끝나는 느낌보다, 인간의 사이클</h2>
<p class="lead">여기서 더 나아가, 작가는 ‘질문의 지속’을 생각해 보고 싶었다고 말합니다.</p>
<p>질문은 질문을 가져오고, 질문과 질문 사이에 존재하는 어떤 답은 ‘…’으로 이어지다가 다음 질문으로 넘어갑니다. 어떤 질문에 답을 함으로써 한 챕터가 마무리되는(끊어지는) 느낌보다, 작가는 <b>인간의 사이클</b>에 더 주목하고 싶었습니다.</p>
<div class="rule"></div>
<p>작가가 붙잡은 세 개의 키워드</p>
<div class="grid">
<div class="card"><b>#1</b>삶의 ‘지속’성</div><div class="card"><b>#2</b>끊기지 않음의 연속성</div><div class="card"><b>#3</b>끊김을 통해 끊기지 않음이 되는 순환적 구조</div></div>
<p style="text-align:center"><button class="btn" data-act="go:philo">철학의 관람차로 가기 ☽</button></p>`]},
philo:{sec:'PHILOSOPHY · 철학',pages:[
`<h2><small>PHILOSOPHY · 출발점</small>카뮈에서 출발하다</h2>
<p class="lead">알베르 카뮈의 부조리 철학에서 출발한 이 작품은, 인간의 질문과 세계의 침묵 사이에서 발생하는 간극을 음파로 표현합니다.</p>
<p>카뮈는 《시지프 신화》에서 부조리를 인식한 인간의 삶과 창조를 중요하게 다룹니다. 작가는 그 가운데 세 가지 태도를 작품의 구조로 옮겼습니다.</p>
<div class="grid"><div class="card"><b>① 부조리</b>답을 원하는 인간과 침묵하는 세계</div><div class="card"><b>② 반항</b>답이 없어도 다시 질문하는 행위</div><div class="card"><b>③ 창조</b>매번 다른 파동을 만들어 내는 일</div></div>
<p>다음 세 장에서 하나씩 살펴봅니다.</p>`,
`<h2><small>① ABSURD · 부조리</small>답을 원하는 인간,<br>침묵하는 세계</h2>
<p>카뮈가 말한 부조리는 인간의 의미를 향한 갈망과 그에 응답하지 않는 세계 사이의 충돌에서 발생한다고 작가는 생각했습니다.</p>
<ul><li>관객이 삶에 관한 질문을 입력한다.</li><li>웹사이트는 그 질문을 분석한다.</li><li>하지만 언어로 된 정답을 반환하지 않는다.</li><li>대신 질문에 대한 답을 음파와 시각적 형태로 변환한다.</li></ul>
<p>예를 들어 관객이 <b>“나는 왜 살아가는 걸까?”</b>라고 입력했을 때, 웹사이트가 삶의 목적을 설명해 주지는 않습니다. 질문에 담긴 특성과 ‘생각되는 대답’을 파동으로 바꾸어 보여 줄 뿐, 직접적으로 답해 주지는 않습니다.</p>
<blockquote>관객은 자신이 기대한 언어적 답변을 받지 못하고, 자신의 질문이 만들어 낸 파동을 마주하게 된다. — 인간의 질문에 명확한 답을 주지 않는 세계라는 부조리의 구조를 미디어아트로 번역한 비유.</blockquote>`,
`<h2><small>② REVOLT · 반항</small>답이 없어도,<br>다시 질문하는 행위</h2>
<p>카뮈에게 반항은 부조리를 없애는 것이 아니라, 그것을 인식하면서도 삶을 포기하지 않는 태도입니다. 작품에서는 관객이 명확한 답을 얻지 못한 뒤에도 <b>다시 질문을 입력하는 행위</b>로 표현됩니다.</p>
<p>첫 번째 파동이 사라지면 화면에는 이런 문장이 나타납니다.</p>
<blockquote style="font-size:1.15em">시스템 : 그렇다면, 당신은 무엇을 알고 싶은가?</blockquote>
<p>관객이 다시 질문을 입력하면 새로운 파동이 생기고, 또 다른 질문이 등장합니다. 질문과 질문이 계속 이어지고, 그 사이에는 질문자가 답을 마음속으로 생각하거나 고민하거나 혼란을 느끼는 순간, <b>질문의 정지 상태 — 끊김 같은 침묵</b>이 놓입니다.</p>
<p>이것은 단순한 웹사이트의 다음 단계가 아니라, 답이 주어지지 않는 상황에서도 계속 질문하는 인간의 태도를 상징합니다.</p>`,
`<h2><small>③ CREATION · 창조</small>같은 질문도,<br>같은 파동은 없다</h2>
<p>작품에서 창조는 관객의 질문이 매번 다른 파동을 생성하는 과정으로 표현됩니다. 같은 질문이라도 입력 시점, 이전 파동의 흔적, 다른 질문과의 관계에 따라 결과가 달라질 수 있습니다.</p>
<p>그것은 코드를 쓴 작가조차 어떻게 될지 모르는 것입니다. 그래서 이 작품에는 <b>고정된 최종 이미지가 존재하지 않습니다.</b> 관객이 질문을 입력하는 한, 작품은 계속 새로운 형태를 만들어 냅니다.</p>
<blockquote>삶의 의미를 완벽하게 발견하는 것이 아니라, 명확한 답이 없는 삶 속에서도 새로운 의미와 형태를 만들어 가는 것. 이것이 카뮈의 창조 개념과 내가 구상한 작품이 만날 수 있는 지점.</blockquote>
<p style="text-align:right;color:#6a5f8f">— 작가 노트 중에서</p>`,
`<h2><small>BEYOND THE CYCLE · 발전 ①</small>순환에서 멈추지 않고,<br>노래를 더하다</h2>
<p>‘부조리 → 반항 → 창조 → 다시 질문’이라는 순환을 그대로 옮기는 것만으로도 하나의 작품이 될 수 있습니다. 하지만 작가는 철학을 <b>사이클링하는 데서 그치지 않고</b>, 그것을 감각으로 더 깊이 건너가게 하는 방법을 찾았습니다.</p>
<p>그 첫 번째가 <b>소리</b>입니다. 파동을 눈으로만 보는 것이 아니라, 질문에 대응하는 소리가 함께 재생되어 관객이 자신의 질문이 시각과 청각으로 변환되는 것을 경험하게 했고, 이 세계를 위해 작가가 직접 만든 테마곡 <b>〈가장 눈부신 파도〉</b>를 더했습니다.</p>
<p>이 공원 왼쪽의 레코드판에서 흐르고 있는 노래가 바로 그 곡입니다.</p>
<p style="text-align:center"><button class="btn" data-act="song">♪ 〈가장 눈부신 파도〉 듣기</button></p>`,
`<h2><small>BEYOND THE CYCLE · 발전 ②</small>다시 묻는 작품</h2>
<p>두 번째는 <b>재질문</b>입니다. 작품은 답을 주지 않을 뿐 아니라, 파동이 사라진 자리에서 관객에게 되묻습니다. 그 질문을 받은 관객은 마음속으로 답을 더듬고, 고민하고, 때로는 혼란을 느끼며 <b>다시 사고하게 됩니다.</b></p>
<p>철학을 설명하는 데서 끝내지 않고, 관객이 직접 그 철학을 한 바퀴 살아 보도록 만드는 장치입니다.</p>
<div class="rule"></div>
<h3>그리고 흔적을 겹치다</h3>
<p>앞서 만들어진 파동은 완전히 사라지지 않고 희미한 흔적으로 남아 다음 질문과 겹쳐집니다. 그래서 질문은 한 번으로 끝나는 사건이 아니라 <b>이어지는 이야기</b>가 됩니다.</p>
<h3>소리가 없어도</h3>
<p>“매질에 따라 우리가 감각할 수 있는 것이 달라진다”는 피드백을 받아들여, 소리가 재생되지 않는 환경에서도 시각적 파동만으로 작품을 경험할 수 있도록 설계했습니다.</p>`,
`<div style="text-align:center;padding-top:5vh"><h2><small>A QUESTION FOR YOU</small>당신은 오늘,<br>어떤 질문을 안고 이곳에 왔나요?</h2>
<p>이 철학의 마지막 장은 작가가 아니라 당신이 씁니다.<br>답이 없어도 괜찮습니다. 다만, 다시 한 번 물어봐 주세요.</p>
<p style="margin-top:1.6em"><button class="btn" data-act="go:echo">◌ 잔향의 호수에서 질문 남기기</button></p></div>`]},
journey:{sec:'THE JOURNEY · 관람의 여정',pages:[
`<h2><small>THE JOURNEY · 일곱 개의 정거장</small>관객이 지나가는 일곱 번의 회전</h2>
<p class="lead">《질문의 잔향》을 마주한 관객은 아래의 일곱 단계를 지나게 됩니다. 회전목마의 일곱 마리 말이 각각 한 단계를 맡고 있어요. 다음 장부터 천천히 넘기며 읽어 보세요.</p>
<canvas class="glyph" data-g="0" width="600" height="260"></canvas>
<p style="color:#5a4f82;font-size:.88em">INTRO → INPUT → SUBMIT → ANALYSIS → GENERATION → RESONANCE → RETURN → (다시) INPUT</p>`,
`<h2><small>STEP 1 · INTRO</small>공백</h2><canvas class="glyph" data-g="1" width="600" height="260"></canvas><p>검은 화면 중앙에 <b>작은 빛 하나</b>가 존재합니다. 아무 설명도, 안내도 없는 공백. 관객은 이 고요 속에서 자신의 질문을 꺼낼 준비를 합니다.</p>`,
`<h2><small>STEP 2 · INPUT</small>질문</h2><canvas class="glyph" data-g="2" width="600" height="260"></canvas><p>관객이 질문을 입력합니다. 예를 들어 이런 문장들입니다.</p><ul><li>나는 왜 살아가는 걸까?</li><li>나는 정말 행복한 걸까?</li><li>모든 것은 결국 사라지는 걸까?</li></ul><p>질문을 입력하는 동안에는 화면을 최대한 비워 두어, 오직 질문에만 집중할 수 있게 하고자 했습니다.</p>`,
`<h2><small>STEP 3 · SUBMIT</small>질문하기</h2><canvas class="glyph" data-g="3" width="600" height="260"></canvas><p>입력창 아래의 <b>‘질문하기’ 버튼</b>을 누르면 질문이 세계로 보내집니다. 질문이 제출된 순간부터 파동이 화면을 점유하기 시작합니다.</p>`,
`<h2><small>STEP 4 · ANALYSIS</small>해석</h2><canvas class="glyph" data-g="4" width="600" height="260"></canvas><p>입력된 텍스트가 분석됩니다. <b>감정, 단어의 반복, 문장의 길이, 질문의 불확실성</b> 등이 수치로 바뀝니다.</p><p>이 과정은 약 1~2초의 시각적 전환으로 표현됩니다. 관객은 자신의 문장이 읽히고 있다는 것을 느끼지만, 그 결과를 말로 듣지는 못합니다.</p>`,
`<h2><small>STEP 5 · GENERATION</small>생성</h2><canvas class="glyph" data-g="5" width="600" height="260"></canvas><p>분석 결과를 바탕으로 <b>파동이 생성</b>됩니다. 동시에 질문에 대응하는 소리가 재생되어, 관객은 자신의 질문이 시각과 청각으로 변환되는 것을 경험합니다.</p><p>소리가 재생되지 않는 환경에서도 파동만으로 작품을 경험할 수 있습니다.</p>`,
`<h2><small>STEP 6 · RESONANCE</small>잔향</h2><canvas class="glyph" data-g="6" width="600" height="260"></canvas><p>소리가 점차 작아지고 파동이 감쇠합니다. 화면에는 흔적이 희미하게 남아 있다가 천천히 사라집니다. 이 사라짐의 시간이 작품에서 가장 조용하고, 가장 중요한 순간입니다.</p>`,
`<h2><small>STEP 7 · RETURN</small>새로운 질문</h2><canvas class="glyph" data-g="7" width="600" height="260"></canvas><p>화면에 <b>질문 하나가 무작위로 나타납니다.</b> 관객은 다시 질문을 입력할 수 있습니다.</p><p>끝은 곧 다음 INPUT의 시작입니다. 질문은 끝나지 않고, 그래서 이 여정은 한 바퀴를 돌아 다시 처음으로 돌아옵니다.</p><p style="text-align:center"><button class="btn" data-act="go:echo">◌ 직접 한 바퀴 돌아 보기</button></p>`]},
making:{sec:'THE MAKING · 제작 과정',pages:[
`<h2><small>THE MAKING · 한눈에 보기</small>질문이 작품이 되기까지</h2>
<p class="lead">《질문의 잔향》은 완성된 답에서 출발한 작품이 아니라, 답을 찾지 못한 물음들에서 출발했습니다. 작가의 노트를 따라 다섯 걸음으로 정리했습니다.</p>
<div class="grid">
<div class="card"><b>STEP 01</b>물음에서 출발하다</div><div class="card"><b>STEP 02</b>개념을 세우다 — 카뮈와 잇기</div><div class="card"><b>STEP 03</b>시스템을 설계하다</div><div class="card"><b>STEP 04</b>보이고 들리는 방식을 정하다</div><div class="card"><b>STEP 05</b>피드백을 받고 다시 생각하다</div></div>
<p>각 단계는 앞 단계가 끝난 뒤에 오는 것이 아니라, 서로를 다시 질문하며 오갔습니다.</p>`,
`<h2><small>STEP 01</small>물음에서 출발하다</h2>
<p>작가의 첫 메모는 결론이 아닌 질문들로 채워져 있었습니다.</p>
<blockquote>음파를 작품으로 어떻게 나타낼 수 있을까?<br>끊김과 끊기지 않음, 음파를 카뮈와 연결지어야 하나?<br>연결짓는다면 어떻게 연결지어야 하나.<br>음파를 직접 시각화할 수 있는 방법? — 디지털 아트</blockquote>
<p>이 질문들 자체가 이 작품의 태도를 보여 줍니다. 답을 먼저 정하고 만드는 것이 아니라, 질문을 붙든 채로 만들어 가는 것.</p>`,
`<h2><small>STEP 02</small>개념을 세우다</h2>
<p>‘인간의 질문’과 ‘세계의 침묵’ 사이의 간극을 <b>음파</b>로 표현하기로 했습니다. 음파는 끊김과 지속, 소멸과 생성이 한 몸에 있는 매체였고, 이 성질이 카뮈의 부조리 철학과 만났습니다.</p>
<p>부조리(답이 없는 세계) → 반항(그래도 다시 묻기) → 창조(매번 새로운 파동). 이 세 태도가 작품의 시스템과 관객의 행동 하나하나에 대응하도록 구조를 짰습니다.</p>
<p>그리고 하나를 더했습니다. 한 질문에 답하고 한 챕터가 끝나는 구조가 아니라, 질문이 질문을 낳는 <b>순환 구조</b>.</p>`,
`<h2><small>STEP 03</small>시스템을 설계하다</h2>
<div class="grid"><div class="card"><b>1 · 입력</b>관객이 질문 문장을 입력합니다.</div><div class="card"><b>2 · 분석</b>감정, 단어의 반복, 문장 길이, 질문의 불확실성을 수치화합니다.</div><div class="card"><b>3 · 전달</b>분석 결과를 JSON 형태로 전달합니다.</div><div class="card"><b>4 · 생성</b>p5.js가 그 값을 받아 그림과 소리를 만들어 냅니다.</div></div>
<p><b>분석과 렌더링을 분리</b>하는 것이 좋겠다는 조언을 받아들였습니다. 이렇게 하면 나중에 분석 방식이나 파동의 모양을 바꾸고 싶을 때, 서로를 건드리지 않고 수정하기가 쉽기 때문입니다.</p>`,
`<h2><small>STEP 04</small>보이고 들리는 방식을 정하다</h2>
<p>철학적인 주제라고 해서 반드시 복잡하고 어두운 디자인을 쓸 필요는 없다는 것을 작가는 알고 있었습니다. 오히려 <b>시각적 요소를 절제하면 파동 자체가 더 강하게 드러날 수 있다</b>고 생각했습니다.</p>
<p>그래서 질문을 입력할 때는 화면을 최대한 비워 두고, 질문이 제출된 순간부터 파동이 화면을 점유하도록 구상했습니다. (작가는 이 부분을 지금도 계속 고민 중입니다.)</p>
<p>소리는 질문에 대응해 생성되며, 소리가 재생되지 않는 환경을 위해 <b>시각적 파동만으로도 작품을 경험할 수 있도록</b> 만들었습니다.</p>`,
`<h2><small>STEP 05</small>피드백, 그리고 열려 있는 질문들</h2>
<p>중간 피드백에서 “매질에 따라 우리가 감각할 수 있는 것이 달라진다”는 이야기를 들었고, 이를 수용해 소리와 시각이 서로를 대신할 수 있도록 설계를 다듬었습니다.</p>
<div class="rule"></div>
<h3>아직 답하지 못한 것들</h3>
<ul><li>입력할 때 화면을 얼마나 비워 둘 것인가</li><li>파동의 형태를 어디까지 절제할 것인가</li><li>같은 질문이 다른 모양이 될 때, 그것을 ‘같은 작품’이라 부를 수 있는가</li></ul>
<p>이 질문들은 작품이 전시되는 동안에도 계속 열려 있습니다. 어쩌면 당신의 질문이 그 답의 한 조각이 될지도 모릅니다.</p>`]},
letter:{sec:'A NOTE ON THE WILL TO SHINE · 작가의 메모',pages:LETTER}
};
const book=$('#book'),scrollEl=$('#scroll'),pgEl=$('#pg'),pagesBox=$('#pages');
let bk=null,bi=0,bBusy=false,bOpener=null;
function renderPage(html){pgEl.innerHTML=html;pgEl.scrollTop=0;[...pgEl.children].forEach((e,i)=>{e.style.opacity='1';e.style.animation=`textReveal .58s ${Math.min(i*.075,.3)}s both`;});
    $$('#pg [data-act]').forEach(b=>b.onclick=()=>{const a=b.dataset.act;if(a==='letter'){closeBook(()=>openStation('letter'))}else if(a==='song'){playTrack(0);toast('♪ 〈가장 눈부신 파도〉')}else if(a.startsWith('go:')){const id=a.slice(3);closeBook(()=>openStation(id))}});
    startGlyphs()}
function openBook(key,page=0){
    bk=BOOKS[key];if(!bk && key==='letter')bk={sec:'A NOTE ON THE WILL TO SHINE · 작가의 메모',pages:LETTER};
    if(key==='letter')bk={sec:'A NOTE ON THE WILL TO SHINE · 작가의 메모',pages:LETTER};
    if(!bk)return;bi=Math.min(page,bk.pages.length-1);$('#bSec').textContent=bk.sec;
    const archiveHeading=$('#archiveHeading');if(archiveHeading)archiveHeading.textContent=bk.sec;
    document.body.classList.add('reading-open');
    book.dataset.section=key;book.classList.add('show');scrollEl.classList.remove('open');void scrollEl.offsetWidth;scrollEl.classList.add('open');
    $('#dots').innerHTML=bk.pages.map((_,i)=>`<i data-i="${i}"></i>`).join('');$$('#dots i').forEach(d=>d.onclick=()=>turn(+d.dataset.i));
    pgEl.innerHTML='';setTimeout(()=>{renderPage(bk.pages[bi]);updNav()},380);chime(PENTA[1],.05,3);chime(PENTA[4],.04,3,.15);updNav();
}
function updNav(){$$('#dots i').forEach((d,i)=>d.classList.toggle('on',i===bi));$('#pn').textContent=String(bi+1).padStart(2,'0')+' / '+String(bk.pages.length).padStart(2,'0');$('#bP').disabled=bi===0;$('#bN').disabled=bi===bk.pages.length-1}
function turn(to){
    if(bBusy||to===bi||to<0||to>=bk.pages.length)return;bBusy=true;const fwd=to>bi;
    const old=pgEl.cloneNode(true);old.removeAttribute('id');old.style.background='inherit';
    pgEl.innerHTML='';bi=to;
    if(fwd){old.classList.add('out');pagesBox.append(old);renderPage(bk.pages[bi])}
    else{renderPage(bk.pages[bi]);pagesBox.insertBefore(old,pgEl);pgEl.classList.add('inb');pgEl.style.background='';}
    chime(PENTA[(bi*2)%8+1],.035,1.6);updNav();
    setTimeout(()=>{old.remove();pgEl.classList.remove('inb');bBusy=false},880);
}
$('#bN').onclick=()=>turn(bi+1);$('#bP').onclick=()=>turn(bi-1);
function closeBookNow(){book.classList.remove('show');document.body.classList.remove('reading-open');stopGlyphs();if(book.dataset.section==='letter')birdState=null;}
function closeBook(cb){if(!book.classList.contains('show'))return cb&&cb();book.style.animation='none';book.style.transition='opacity .6s';book.style.opacity=0;
    setTimeout(()=>{closeBookNow();book.style.opacity='';book.style.transition='';book.style.animation='';setMode('free');if(cb)cb();else backToFree()},600)}
$('#bX').onclick=()=>closeBook();
/* ───────── 관람 여정의 작은 파동 도해 ───────── */
let glyphRAF=null;
function stopGlyphs(){cancelAnimationFrame(glyphRAF);glyphRAF=null}
function startGlyphs(){stopGlyphs();const cs=$$('#pg canvas.glyph');if(!cs.length)return;
    const loop=()=>{const tt=performance.now()/1000;for(const c of cs){const g=c.getContext('2d'),w=c.width,h=c.height,k=+c.dataset.g;g.clearRect(0,0,w,h);
      g.fillStyle='#10143a';g.beginPath();g.roundRect?g.roundRect(0,0,w,h,16):g.rect(0,0,w,h);g.fill();
      const grad=g.createRadialGradient(w/2,h/2,0,w/2,h/2,w*.55);grad.addColorStop(0,'rgba(80,100,220,.3)');grad.addColorStop(1,'rgba(0,0,0,0)');g.fillStyle=grad;g.fillRect(0,0,w,h);
      g.strokeStyle='rgba(225,232,255,.85)';g.fillStyle='#fff';g.lineWidth=1.6;g.lineCap='round';const cxx=w/2,cyy=h/2;
      const wob=(r,i,a=1)=>{g.beginPath();for(let q=0;q<=90;q++){const an=q/90*TAU;const rr_=r+Math.sin(an*3+tt*1.2+i*.7)*r*.06*a+Math.sin(an*5-tt*.9+i)*r*.04*a;g[q?'lineTo':'moveTo'](cxx+Math.cos(an)*rr_*1.25,cyy+Math.sin(an)*rr_*.8)}g.closePath();g.stroke()};
      if(k===0){for(let i=0;i<7;i++){const a=-Math.PI/2+i*TAU/7,px=cxx+Math.cos(a)*88*1.4,py=cyy+Math.sin(a)*88*.9,on=Math.floor(tt*1.1)%7===i;g.globalAlpha=on?1:.45;g.beginPath();g.arc(px,py,on?9:5,0,TAU);g.fill();g.globalAlpha=1}g.globalAlpha=.4;g.beginPath();g.ellipse(cxx,cyy,123,80,0,0,TAU);g.stroke();g.globalAlpha=1}
      else if(k===1){const r=6+Math.sin(tt*1.4)*2;const gr=g.createRadialGradient(cxx,cyy,0,cxx,cyy,60);gr.addColorStop(0,'rgba(255,255,255,.95)');gr.addColorStop(1,'rgba(150,170,255,0)');g.fillStyle=gr;g.fillRect(cxx-70,cyy-70,140,140);g.fillStyle='#fff';g.beginPath();g.arc(cxx,cyy,r,0,TAU);g.fill()}
      else if(k===2){g.font='26px Gowun Batang, serif';g.textAlign='center';const s='나는 왜 살아가는 걸까?',n=Math.floor((tt*5)%(s.length+14));g.fillText(s.slice(0,Math.min(n,s.length)),cxx,cyy+8);if(Math.floor(tt*2)%2){const wv=g.measureText(s.slice(0,Math.min(n,s.length))).width;g.fillRect(cxx+wv/2+4,cyy-14,2,28)}}
      else if(k===3){const f=(tt*.8)%1;g.strokeRect(cxx-70,cyy-20,140,40);g.font='15px Gowun Batang, serif';g.textAlign='center';g.fillText('질문하기',cxx,cyy+5);g.globalAlpha=1-f;g.beginPath();g.ellipse(cxx,cyy,70+f*150,20+f*60,0,0,TAU);g.stroke();g.globalAlpha=1}
      else if(k===4){const lab=['감정','반복','길이','불확실'];for(let i=0;i<4;i++){const v=.25+.7*Math.abs(Math.sin(tt*.9+i*1.7)),y=48+i*50;g.globalAlpha=.7;g.font='13px Gowun Batang';g.textAlign='left';g.fillText(lab[i],60,y+4);g.globalAlpha=1;g.strokeRect(130,y-4,380,8);g.fillRect(130,y-4,380*v,8)}}
      else if(k===5){const f=(tt*.5)%1;for(let i=0;i<14;i++){g.globalAlpha=clamp(1-i/14)*.9;wob(10+i*8*(.3+f*.9),i)}g.globalAlpha=1}
      else if(k===6){const f=(tt*.35)%1;for(let i=0;i<14;i++){g.globalAlpha=clamp((1-f)*(1-i/16))*.9;wob(10+i*8,i,1-f*.5)}g.globalAlpha=1}
      else if(k===7){g.font='56px Cormorant Garamond, serif';g.textAlign='center';g.globalAlpha=.4+.6*Math.abs(Math.sin(tt*1.2));g.fillText('?',cxx,cyy+18);g.globalAlpha=1;g.beginPath();g.arc(cxx,cyy,70,tt*1.6,tt*1.6+4.2);g.stroke();const ea=tt*1.6+4.2;g.beginPath();g.arc(cxx+Math.cos(ea)*70,cyy+Math.sin(ea)*70,4,0,TAU);g.fill()}
    }glyphRAF=requestAnimationFrame(loop)};loop()}


/* ═══════════════════════════════════════════════════════════
   WORLD RUNTIME · interaction completion
   The supplied source ended before its frame loop and final
   interaction wiring. This completes the 2D world controls.
   ═══════════════════════════════════════════════════════════ */
let __lastFrame = performance.now();
let __echoRAF = 0;
let __letterSkip = false;
let __letterPage = 0;
let __echoTraces = [];
let __echoNow = null;
let __echoCount = 0;
let __aerialRAF = 0;

function __frame(now){
    const dt = Math.min(.045, Math.max(.001, (now - __lastFrame) / 1000));
    __lastFrame = now;
    t += dt;

    // Camera tween and eased free movement.
    if(tw){
        const u = clamp((now/1000 - tw.t0) / tw.dur);
        const e = tw.ease(u);
        cam.x = lerp(tw.from.x, tw.to.x, e);
        cam.y = lerp(tw.from.y, tw.to.y, e);
        cam.z = lerp(tw.from.z, tw.to.z, e);
        if(u >= 1){
            const done = tw;
            tw = null;
            cam.x = done.to.x; cam.y = done.to.y; cam.z = done.to.z;
            camT.x = cam.x; camT.y = cam.y; camT.z = cam.z;
            done.res();
        }
    } else {
        const k = 1 - Math.exp(-dt * camK);
        cam.x += (camT.x - cam.x) * k;
        cam.y += (camT.y - cam.y) * k;
        cam.z += (camT.z - cam.z) * k;
    }

    // Always use a true cover scale: the illustrated world must reach every viewport edge.
    // Never shrink the 1672×941 scene to fit; crop its edges instead of exposing black bars.
    // On compact phones held horizontally, fit the entire 16:9 artwork inside
    // the shorter viewport dimension. The CSS background fills the side gutters,
    // while the full composition and all mapped touch targets remain visible.
    const compactPhoneLandscape = isCompactPhoneLandscape() && H<=560;
    const baseScale = compactPhoneLandscape
      ? Math.min(W/WORLD_W, H/WORLD_H)
      : Math.max(W/WORLD_W, H/WORLD_H);
    S=Math.max(.18,baseScale)*cam.z;
    // Keep the camera inside the visible world bounds at the current zoom and viewport size.
    // This prevents dragging or station fly-ins from revealing empty canvas outside the artwork.
    const halfWorldViewW=W/(2*S), halfWorldViewH=H/(2*S);
    const minCamX=Math.min(WORLD_W/2,halfWorldViewW);
    const maxCamX=Math.max(WORLD_W/2,WORLD_W-halfWorldViewW);
    const minCamY=Math.min(WORLD_H/2,halfWorldViewH);
    const maxCamY=Math.max(WORLD_H/2,WORLD_H-halfWorldViewH);
    cam.x=clamp(cam.x,minCamX,maxCamX);camT.x=clamp(camT.x,minCamX,maxCamX);
    cam.y=clamp(cam.y,minCamY,maxCamY);camT.y=clamp(camT.y,minCamY,maxCamY);
    const artLayer=$('#illustrationLayer');
    if(artLayer){artLayer.style.setProperty('--park-shift','0px');artLayer.style.setProperty('--park-y-shift','0px');}
    camOff.x += (0 - camOff.x) * Math.min(1,dt*3.2);
    camOff.y += (0 - camOff.y) * Math.min(1,dt*3.2);

    // Rides and visitors continue moving independently.
    boost += (boostT - boost) * Math.min(1,dt*1.2);
    wheelAng += dt * .22 * boost;
    carAng += dt * .34 * boost;
    energy *= Math.pow(.94,dt*60);
    for(const p of people){
        p.pause = Math.max(0,(p.pause||0)-dt);
        p.say = Math.max(0,(p.say||0)-dt);
        const motion=Math.sin(t*p.speed*2.4+p.phase);
        p.x=p.xBase+motion*p.amp;
        p.y=p.yBase+Math.sin(t*p.speed*4+p.phase)*1.15;
    }
    for(const o of orbs) if(o.p>0) o.p=Math.max(0,o.p-.006);

    drawScene(dt);
    if(mode!=='gate' && mode!=='cine') updateLabels();
    updateArtHotspots();

    if($('#echo').classList.contains('show')) drawEchoScene();
    requestAnimationFrame(__frame);
}
requestAnimationFrame(__frame);
setTimeout(()=>{$('#load').style.opacity='0';setTimeout(()=>$('#load').remove(),700)},500);

/* ───────── 마우스·터치로 월드 걷기 ───────── */
let __drag = null;
function __worldPoint(clientX,clientY){
    return {
        x: (clientX-W/2)/S + cam.x + camOff.x,
        y: (clientY-H/2)/S + cam.y + camOff.y
    };
}
cv.addEventListener('pointerdown',e=>{
    if(mode!=='free') return;
    __drag={x:e.clientX,y:e.clientY,lastX:e.clientX,moved:false};
    try{cv.setPointerCapture(e.pointerId)}catch(_){}
    cv.classList.add('drag');lastInteract=t;
});
cv.addEventListener('pointermove',e=>{
    mouse.x=clamp(e.clientX/W);mouse.y=clamp(e.clientY/H);
    if(!__drag || mode!=='free') return;
    const dx=e.clientX-__drag.lastX;
    if(Math.abs(e.clientX-__drag.x)>5 || Math.abs(e.clientY-__drag.y)>5) __drag.moved=true;
    if(__drag.moved){
        camT.x=clamp(camT.x-dx/Math.max(.18,S),0,WORLD_W);
        __drag.lastX=e.clientX;lastInteract=t;
    }
});
function __worldClick(e){
    const p=__worldPoint(e.clientX,e.clientY);
    // Crystal orbs carry a short question and leave a ripple.
    let oi=-1;
    for(let i=0;i<orbs.length;i++){
        const o=orbs[i];
        if(Math.hypot(p.x-o.x,p.y-o.y)<o.r+42){oi=i;break}
    }
    if(oi>=0){
        const o=orbs[oi];o.p=1;
        const q=ORB_Q[oi%ORB_Q.length];
        ripples.push({x:o.x,y:o.y,t0:t,dur:2.6,max:180,col:'195,205,255'});
        floatText(q,e.clientX,e.clientY-20,'bubble');
        chime(PENTA[(oi+2)%PENTA.length],.08,2.6);
        return;
    }
    // Visitors are interactive too: a thought briefly appears above them.
    let nearest=null,dist=Infinity;
    for(const personData of people){
        const py=personY(personData),dd=Math.hypot(p.x-personData.x,p.y-py);
        if(dd<dist){dist=dd;nearest=personData}
    }
    if(nearest && dist<76){
        nearest.say=3.8;nearest.pause=1.2;
        const q=PPL_Q[Math.floor(Math.abs(nearest.x/137))%PPL_Q.length];
        floatText(q,e.clientX,e.clientY-45,'bubble');
        chime(PENTA[Math.floor(Math.abs(nearest.x))%PENTA.length],.045,2.0);
        return;
    }
    // A free click on the reflective floor creates a small resonance.
    ripples.push({x:p.x,y:Math.max(HORIZON+12,p.y),t0:t,dur:2.2,max:130,col:'180,198,255'});
    chime(PENTA[Math.floor(Math.abs(p.x/90))%PENTA.length],.035,1.8);
}
cv.addEventListener('pointerup',e=>{
    if(!__drag)return;
    const wasDrag=__drag.moved;__drag=null;cv.classList.remove('drag');
    if(!wasDrag && mode==='free') __worldClick(e);
});
cv.addEventListener('pointercancel',()=>{__drag=null;cv.classList.remove('drag')});
window.addEventListener('pointermove',e=>{
    mouse.x=clamp(e.clientX/W);mouse.y=clamp(e.clientY/H);
});
// The page is a fixed game viewport. Mouse-wheel scrolling must never drag the artwork.
window.addEventListener('wheel',e=>{
    if(e.target.closest('#book,#echo,#ui,#worldPlayer,#rec')) return;
    e.preventDefault();
},{passive:false});
window.addEventListener('touchmove',e=>{
    if(e.target.closest('#book,#echo,#ui,#worldPlayer,#rec,#yt')) return;
    e.preventDefault();
},{passive:false});
window.addEventListener('keydown',e=>{
    if(e.key==='Escape'){
        if($('#book').classList.contains('show')) closeBook();
        else if($('#echo').classList.contains('show')) closeEcho();
        return;
    }
    if(mode==='free' && (e.key==='ArrowRight'||e.key==='ArrowLeft')){
        camT.x=clamp(camT.x+(e.key==='ArrowRight'?260:-260),0,WORLD_W);
    }
    if(e.code==='Space' && !['INPUT','TEXTAREA'].includes(document.activeElement.tagName)){
        e.preventDefault();togglePlay();
    }
});

/* ───────── 작가의 편지: 하얀 새의 비행 ───────── */
function __drawAerial(g,elapsed){
    const w=W,h=H;
    // The flyover uses the same detailed illustration as the world, with a slow cinematic camera drift.
    if(parkIllustration.complete && parkIllustration.naturalWidth){
        const scale=Math.max(w/parkIllustration.naturalWidth,h/parkIllustration.naturalHeight)*1.08;
        const dw=parkIllustration.naturalWidth*scale,dh=parkIllustration.naturalHeight*scale;
        const drift=Math.sin(elapsed*.14)*w*.018;
        g.drawImage(parkIllustration,(w-dw)/2-drift,(h-dh)/2,dw,dh);
    } else {
        const bg=g.createLinearGradient(0,0,0,h);bg.addColorStop(0,'#03040d');bg.addColorStop(1,'#111638');g.fillStyle=bg;g.fillRect(0,0,w,h);
    }
    const veil=g.createLinearGradient(0,0,0,h);veil.addColorStop(0,'rgba(4,6,18,.08)');veil.addColorStop(.72,'rgba(4,6,18,.24)');veil.addColorStop(1,'rgba(4,6,18,.68)');g.fillStyle=veil;g.fillRect(0,0,w,h);
    // Moving pearl lights travel across the same palace panorama.
    g.globalCompositeOperation='lighter';
    for(let i=0;i<42;i++){
        const u=(i/42+elapsed*.018)%1,px=u*w,py=h*(.2+.58*((i*17)%43)/43)+Math.sin(elapsed*.8+i)*5;
        const r=i%7===0?2.1:1.05,alpha=.24+.5*Math.abs(Math.sin(elapsed*1.4+i));
        const halo=g.createRadialGradient(px,py,0,px,py,r*7);halo.addColorStop(0,`rgba(240,245,255,${alpha})`);halo.addColorStop(1,'rgba(165,185,255,0)');
        g.fillStyle=halo;g.fillRect(px-r*7,py-r*7,r*14,r*14);
    }
    g.globalCompositeOperation='source-over';
    // The white bird carries the note through the light above the park.
    const u=clamp(elapsed/5.7),be=eio(u);
    const bx=lerp(w+110,w*.78,be),by=h*.18+Math.sin(u*Math.PI)*h*.18+Math.sin(elapsed*4)*4;
    if(birdArtwork.complete&&birdArtwork.naturalWidth){
      g.save();g.translate(bx,by);g.rotate(Math.sin(elapsed*1.8)*.035);
      // The exact dove and its attached envelope are cropped from the supplied artwork.
      g.drawImage(birdArtwork,-100,-80,200,160);g.restore();
    }
    const cap=$('#skyCap');cap.textContent=elapsed<2.2?'한 사람의 오래된 질문이,':elapsed<4.2?'하얀 새의 날개를 타고':'당신에게 도착합니다.';cap.classList.add('on');
}
function __aerialFlight(){
    return new Promise(resolve=>{
        const el=$('#sky'),canvas=$('#skyCv'),g=canvas.getContext('2d');
        el.classList.add('show');$('#skyCap').classList.remove('on');$('#skip').style.display='inline-flex';
        const dpr=Math.min(devicePixelRatio||1,1.5);
        canvas.width=Math.floor(W*dpr);canvas.height=Math.floor(H*dpr);canvas.style.width=W+'px';canvas.style.height=H+'px';
        const start=performance.now();
        const tick=now=>{
            const elapsed=(now-start)/1000;
            g.setTransform(dpr,0,0,dpr,0,0);__drawAerial(g,elapsed);
            if(__letterSkip || elapsed>5.9){
                cancelAnimationFrame(__aerialRAF);__aerialRAF=0;resolve();return;
            }
            __aerialRAF=requestAnimationFrame(tick);
        };
        __aerialRAF=requestAnimationFrame(tick);
    });
}
async function startLetter(){
    __letterSkip=false;birdState=null;
    $('#sky').classList.add('show');
    await __aerialFlight();
    $('#sky').classList.remove('show');$('#skip').style.display='none';$('#skyCap').classList.remove('on');
    // The white bird reaches the lamp and delivers the letter as a luminous text archive.
    birdState={phase:'in',from:{x:1400,y:140},dur:2.8,t0:t};
    await sleep(2500);
    if(mode==='busy')openBook('letter',0);
}
$('#skip').onclick=()=>{__letterSkip=true;};

/* ───────── 잔향의 호수: 질문 → 분석 → 파동 → 잔향 → 재질문 ───────── */
const echoCv=$('#echoCv'),echoCtx=echoCv.getContext('2d');
let __echoW=1,__echoH=1,__echoD=1;
function resizeEcho(){
    __echoD=Math.min(devicePixelRatio||1,1.5);__echoW=innerWidth;__echoH=innerHeight;
    echoCv.width=Math.floor(__echoW*__echoD);echoCv.height=Math.floor(__echoH*__echoD);
}
addEventListener('resize',resizeEcho);resizeEcho();
function openEcho(){
    setMode('echo');$('#echo').classList.add('show');
    $('#eMsg').textContent='당신의 질문을 이 호수에 놓아 주세요.';
    $('#meters').classList.remove('on');$('#echoLink').classList.remove('visible');$('#eIn').value='';
    $('#eIn').focus({preventScroll:true});
    __echoRAF=0;drawEchoScene();
}
function closeEcho(){
    $('#echo').classList.remove('show');
    setMode('free');backToFree(1.08);
}
$('#echoX').onclick=closeEcho;
function __echoFeatures(text){
    const chars=[...text],words=text.trim().split(/\s+/).filter(Boolean);
    const repeat=Math.max(0,1-(new Set(chars).size/Math.max(1,chars.length)));
    const uncertainty=(text.match(/[?？…]|왜|어떻게|무엇|정말|혹시|어쩌면/g)||[]).length;
    const emotions=(text.match(/행복|슬픔|두렵|불안|사랑|외롭|걱정|희망|싫|좋|아프|그립|무섭|빛/g)||[]).length;
    return {
      length:clamp(chars.length/80,.08,1),
      repeat:clamp(repeat*1.8,.08,.95),
      uncertainty:clamp(uncertainty/5,.12,1),
      emotion:clamp((emotions+1)/5,.12,1),
      seed:hashStr(text+':'+(++__echoCount))
    };
}
function __setEchoStage(stage){
    const names=['INTRO','INPUT','ANALYSIS','GENERATION','RESONANCE','RETURN'];
    $$('#stages span').forEach((e,i)=>e.classList.toggle('on',i===names.indexOf(stage)));
}
function __submitEcho(){
    const input=$('#eIn'),text=input.value.trim();
    if(!text){$('#eMsg').textContent='한 문장이라도 이 호수에 놓아 주세요.';input.focus();return}
    const f=__echoFeatures(text);
    __echoNow={text,seed:f.seed,features:f,time:t,amp:.2+f.length*.65,phase:(f.seed%628)/100};
    __echoTraces.push(__echoNow);if(__echoTraces.length>8)__echoTraces.shift();
    input.value='';$('#eMsg').textContent='질문의 결을 읽고 있습니다.';
    $('#meters').classList.add('on');$('#echoLink').classList.remove('visible');
    ['emotion','repeat','length','uncertainty'].forEach((k,i)=>{
        const map={emotion:'감정',repeat:'단어의 반복',length:'문장의 길이',uncertainty:'질문의 불확실성'};
        const row=[...$('#meters').children][i],bar=row.querySelector('i');
        row.firstChild.textContent=map[k];bar.style.width=(f[k]*100)+'%';
    });
    const flow=['INPUT','ANALYSIS','GENERATION','RESONANCE','RETURN'];
    flow.forEach((s,i)=>setTimeout(()=>{if($('#echo').classList.contains('show'))__setEchoStage(s)},i*650));
    const scaleIdx=f.seed%PENTA.length;
    chime(PENTA[scaleIdx],.08,2.6);chime(PENTA[(scaleIdx+3)%PENTA.length],.045,3.1,.22);
    setTimeout(()=>{if($('#echo').classList.contains('show'))$('#eMsg').textContent='이 파동은 정답이 아니라, 당신의 질문이 남긴 감각적 응답입니다.'},2900);
    setTimeout(()=>{if($('#echo').classList.contains('show')){$('#eMsg').textContent='그렇다면, 당신은 무엇을 알고 싶은가?';$('#echoLink').classList.add('visible');}},4800);
}
$('#eForm').addEventListener('submit',e=>{e.preventDefault();__submitEcho()});
const echoVisit=$('#echoVisit'),echoLinkHint=$('#echoLinkHint');
if(CONFIG.ORIGINAL_URL){echoVisit.href=CONFIG.ORIGINAL_URL;echoVisit.removeAttribute('aria-disabled');echoVisit.classList.remove('disabled');echoLinkHint.textContent='질문을 실제 작품에 이어서 남길 수 있습니다.';}
else{echoVisit.removeAttribute('href');echoVisit.setAttribute('aria-disabled','true');echoVisit.classList.add('disabled');echoLinkHint.textContent='질문을 실제 작품에 이어서 남길 수 있습니다.';}
$('#eIn').addEventListener('input',()=>$('#echoLink').classList.remove('visible'));
function drawEchoScene(){
    if(!$('#echo').classList.contains('show'))return;
    const g=echoCtx,w=__echoW,h=__echoH,d=__echoD,now=t;
    g.setTransform(d,0,0,d,0,0);g.clearRect(0,0,w,h);
    const grad=g.createRadialGradient(w*.5,h*.43,0,w*.5,h*.43,Math.max(w,h)*.75);
    grad.addColorStop(0,'rgba(30,38,95,.3)');grad.addColorStop(1,'rgba(2,4,14,.82)');g.fillStyle=grad;g.fillRect(0,0,w,h);
    const cx=w*.5,cy=h*.42;
    g.globalCompositeOperation='lighter';
    for(let j=0;j<__echoTraces.length;j++){
        const q=__echoTraces[j],age=now-q.time,fade=Math.max(0,1-age/42);
        if(fade<=0)continue;
        const f=q.features,seed=q.seed;
        for(let ring=0;ring<4;ring++){
            const rad=36+age*20+ring*23;
            g.beginPath();
            for(let k=0;k<=220;k++){
                const a=k/220*TAU;
                const noise=Math.sin(a*(4+seed%7)+now*.8+ring)*f.repeat*8+
                    Math.sin(a*(9+ring)+now*.44+q.phase)*f.uncertainty*6;
                const rr=rad+noise+Math.sin(a*3+q.phase)*f.emotion*5;
                const x=cx+Math.cos(a)*rr*(1+f.length*.18),y=cy+Math.sin(a)*rr*.54;
                if(k===0)g.moveTo(x,y);else g.lineTo(x,y);
            }
            g.closePath();g.strokeStyle=`rgba(${165+ring*12},${184+ring*10},255,${fade*(.24+f.emotion*.18)})`;g.lineWidth=1.05+ring*.22;g.stroke();
        }
    }
    if(!__echoTraces.length){
        for(let i=0;i<5;i++){g.beginPath();g.ellipse(cx,cy,100+i*24+Math.sin(now*.5+i)*4,55+i*14,0,0,TAU);g.strokeStyle=`rgba(185,205,255,${.2-i*.025})`;g.lineWidth=1;g.stroke()}
    }
    // the newest trace pulses outward and leaves a residual line
    if(__echoNow){
        const q=__echoNow,f=q.features,age=now-q.time;
        const maxW=Math.min(w*.42,520),amp=30+f.length*74;
        g.beginPath();
        for(let x=0;x<=560;x++){
            const px=cx-maxW+x/560*maxW*2;
            const env=Math.sin((x/560)*Math.PI);
            const wave=Math.sin(x*.065+now*2+q.phase)*amp*env+
                Math.sin(x*.021+q.phase*1.9)*amp*.35*env;
            const py=cy+wave;
            if(x===0)g.moveTo(px,py);else g.lineTo(px,py);
        }
        g.strokeStyle=`rgba(231,238,255,${Math.max(.1,1-age/16)*.85})`;g.lineWidth=1.8;g.shadowColor='#a8bdff';g.shadowBlur=18;g.stroke();g.shadowBlur=0;
    }
    g.globalCompositeOperation='source-over';
}


/* ───────── 초기화 / 접근성 ───────── */
$('#load').setAttribute('aria-live','polite');
$('#world').setAttribute('tabindex','0');
renderRec();
updateWorldPlayer();
setMode('gate');

/* ============================================================
   REAL BUTTONS ALIGNED TO THE CONTROLS PRINTED IN THE ARTWORK
   The background illustration stays visually untouched. Each visible
   label/control has a real accessible button layered over its exact area.
   ============================================================ */
const artHotspotButtons=$$('#artHotspots button');
function updateArtHotspots(){
  for(const b of artHotspotButtons){
    const action=b.dataset.action;
    const allowed = mode==='gate';
    if(!allowed){b.style.display='none';b.style.pointerEvents='none';continue;}
    const x=Number(b.dataset.x),y=Number(b.dataset.y),w=Number(b.dataset.w),h=Number(b.dataset.h);
    // Match the exact camera transform used to draw the original 1672 × 941 image.
    const left=W/2+(x-(cam.x+camOff.x))*S-w*S/2;
    const top=H/2+(y-(cam.y+camOff.y))*S-h*S/2;
    b.style.display='block';b.style.pointerEvents='auto';
    b.style.left=left+'px';b.style.top=top+'px';
    b.style.width=(w*S)+'px';b.style.height=(h*S)+'px';
  }
}
function goFromArtwork(id){
  if(mode==='gate')return enterWorld(id);
  if(mode==='free')return openStation(id);
}
function openMusicFromArtwork(toggle=false,autoPlay=false){
  const rec=$('#rec');
  if(mode==='gate'){
    if(toggle && document.body.classList.contains('playlist-gate-open')){closeMusicPanel();return}
    document.body.classList.add('playlist-gate-open');rec.classList.add('open');rec.classList.remove('min');renderRec();
    if(autoPlay&&!playing)playTrack(cur,true);
    return;
  }
  if(mode==='free'){
    if(toggle)rec.classList.toggle('open');else rec.classList.add('open');
    rec.classList.remove('min');renderRec();
    if(autoPlay&&!playing)playTrack(cur,true);
  }
}
function seekFromArtwork(e,b){
  const rect=b.getBoundingClientRect();
  const fraction=clamp((e.clientX-rect.left)/Math.max(1,rect.width));
  const tr=tracks[cur];
  if(tr.type==='file'&&au&&Number.isFinite(au.duration)&&au.duration>0){au.currentTime=fraction*au.duration;}
  else if(tr.type==='yt'&&ytReady&&ytP&&ytP.getDuration){try{ytP.seekTo(fraction*ytP.getDuration(),true);}catch(_){}}
  else toast('재생을 시작한 뒤 위치를 이동할 수 있어요.');
}
artHotspotButtons.forEach(b=>{
  b.addEventListener('click',e=>{
    e.preventDefault();e.stopPropagation();
    const action=b.dataset.action;
    if(action==='enter'){if(mode==='gate')enterWorld();return;}
    if(action==='artist'){goFromArtwork('artist');return;}
    if(action==='philo'){goFromArtwork('philo');return;}
    if(action==='journey'){goFromArtwork('journey');return;}
    if(action==='making'){goFromArtwork('making');return;}
    if(action==='letter'){goFromArtwork('letter');return;}
    if(action==='music'){openMusicFromArtwork(false,false);return;}
    if(action==='prev'){prevTrack();return;}
    if(action==='play'){togglePlay();return;}
    if(action==='next'){nextTrack();return;}
    if(action==='seek'){seekFromArtwork(e,b);return;}
    if(action==='playlist'){openMusicFromArtwork(true,false);return;}
  });
  b.addEventListener('pointerdown',()=>{if(b.dataset.action==='enter')b.classList.add('pressed')});
  ['pointerup','pointercancel','pointerleave'].forEach(type=>b.addEventListener(type,()=>b.classList.remove('pressed')));
});
updateArtHotspots();
