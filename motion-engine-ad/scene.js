/* Original Arabic promo scene for Almasawi Tech. All visuals are authored canvas motion graphics. */
const C=window.MOTION_CONFIG,W=720,H=1280,canvas=document.querySelector("#film"),ctx=canvas.getContext("2d");
canvas.width=W;canvas.height=H;
const {clamp,ease}=HB;
const navy="#080d1b",blue="#3478f6",violet="#9b72ff",white="#f7f8ff",muted="#b8c3dc";
const font='"Noto Sans Arabic","Noto Naskh Arabic",sans-serif';
const mix=(a,b,p)=>a+(b-a)*p;
function round(x,y,w,h,r=24){ctx.beginPath();ctx.roundRect(x,y,w,h,r);}
function card(x,y,w,h,fill="rgba(255,255,255,.075)",stroke="rgba(255,255,255,.14)"){
 round(x,y,w,h,26);ctx.fillStyle=fill;ctx.fill();ctx.lineWidth=2;ctx.strokeStyle=stroke;ctx.stroke();
}
function txt(s,x,y,size,color=white,weight=700,max=650){
 ctx.save();ctx.direction="rtl";ctx.textAlign="center";ctx.textBaseline="middle";
 ctx.font=weight+" "+size+"px "+font;ctx.fillStyle=color;ctx.shadowColor="rgba(52,120,246,.25)";ctx.shadowBlur=12;
 ctx.fillText(s,x,y,max);ctx.restore();
}
function glow(x,y,r,color,alpha=.22){
 const g=ctx.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,color.replace(")",","+alpha+")").replace("rgb","rgba"));g.addColorStop(1,"rgba(8,13,27,0)");
 ctx.fillStyle=g;ctx.fillRect(x-r,y-r,2*r,2*r);
}
function bg(t){
 const g=ctx.createLinearGradient(0,0,W,H);g.addColorStop(0,"#101a36");g.addColorStop(.55,navy);g.addColorStop(1,"#15102d");ctx.fillStyle=g;ctx.fillRect(0,0,W,H);
 glow(120+Math.sin(t*.5)*35,220,330,"rgba(52,120,246)",.27);
 glow(620,980+Math.cos(t*.4)*40,380,"rgba(155,114,255)",.19);
 ctx.save();ctx.globalAlpha=.13;ctx.strokeStyle="#8295c5";ctx.lineWidth=1;
 for(let x=28;x<W;x+=42){ctx.beginPath();ctx.moveTo(x,0);ctx.lineTo(x,H);ctx.stroke();}
 for(let y=28;y<H;y+=42){ctx.beginPath();ctx.moveTo(0,y);ctx.lineTo(W,y);ctx.stroke();}
 ctx.restore();
}
function pill(label,y,t){
 const p=ease.outCubic(clamp((t-y/1000)/.55));ctx.save();ctx.globalAlpha=p;ctx.translate(0,(1-p)*28);
 card(170,y,380,58,"rgba(52,120,246,.14)","rgba(105,151,255,.35)");txt(label,360,y+29,23,"#dce7ff",600);ctx.restore();
}
function render(t){
 bg(t);
 // Scene 1 — brand reveal
 if(t<3.1){
  const p=ease.outBack(clamp(t/.9));ctx.save();ctx.globalAlpha=clamp(t/.35);
  ctx.translate(360,390);ctx.rotate((1-p)*-.18);ctx.scale(p,p);
  const grad=ctx.createLinearGradient(-100,-100,100,100);grad.addColorStop(0,blue);grad.addColorStop(1,violet);
  round(-94,-94,188,188,42);ctx.fillStyle=grad;ctx.fill();
  ctx.strokeStyle="rgba(255,255,255,.8)";ctx.lineWidth=8;ctx.beginPath();ctx.moveTo(-48,20);ctx.lineTo(0,-45);ctx.lineTo(48,20);ctx.stroke();
  ctx.beginPath();ctx.moveTo(-34,38);ctx.lineTo(34,38);ctx.stroke();
  ctx.restore();
  txt("المساوى تك",360,570,66,white,800);
  txt("التقنية ببساطة… والإبداع بلا حدود",360,650,27,muted,500);
  txt("ذكاء اصطناعي  •  برمجة  •  تطبيقات",360,1080,22,"#9fb7ee",600);
 }
 // Scene 2 — AI tools
 if(t>=2.45&&t<6.1){
  const p=ease.outCubic(clamp((t-2.45)/.55));ctx.save();ctx.globalAlpha=p;ctx.translate(0,(1-p)*45);
  txt("اكتشف أدوات الذكاء الاصطناعي",360,245,42,white,800);
  txt("أفكار أسرع… ونتائج أذكى",360,310,25,muted,500);
  const items=[["✦","أدوات AI"],["⌘","برمجة"],["▣","تطوير تطبيقات"]];
  items.forEach((it,i)=>{
   const y=430+i*165,slide=ease.outBack(clamp((t-(2.8+i*.18))/.55));
   ctx.save();ctx.globalAlpha=slide;ctx.translate((1-slide)*90,0);
   card(78,y,564,126,"rgba(255,255,255,.075)","rgba(123,153,220,.22)");
   const g=ctx.createLinearGradient(110,y,220,y+100);g.addColorStop(0,blue);g.addColorStop(1,violet);
   round(505,y+20,84,84,22);ctx.fillStyle=g;ctx.fill();txt(it[0],547,y+62,38,white,700);
   txt(it[1],420,y+63,34,white,700);ctx.restore();
  });
  ctx.restore();
 }
 // Scene 3 — mobile creation
 if(t>=5.55&&t<9.2){
  const p=ease.outCubic(clamp((t-5.55)/.6));ctx.save();ctx.globalAlpha=p;ctx.translate(0,(1-p)*35);
  txt("مشاريعك تبدأ من هاتفك",360,250,48,white,800);
  txt("نتعلم البرمجة ونبني التطبيقات خطوة بخطوة",360,325,24,muted,500);
  ctx.save();ctx.translate(360,690);ctx.rotate(Math.sin(t*1.2)*.025);
  const g=ctx.createLinearGradient(-130,-250,130,250);g.addColorStop(0,"#263e70");g.addColorStop(1,"#111a32");
  round(-142,-265,284,530,42);ctx.fillStyle="#d9e3ff";ctx.fill();round(-132,-255,264,510,34);ctx.fillStyle=g;ctx.fill();
  round(-88,-190,176,52,15);ctx.fillStyle="rgba(52,120,246,.32)";ctx.fill();txt("تطبيقك",0,-164,22,white,700);
  for(let i=0;i<3;i++){card(-92,-90+i*88,184,66,"rgba(255,255,255,.09)","rgba(255,255,255,.12)");ctx.fillStyle=i===1?violet:blue;ctx.beginPath();ctx.arc(60,-57+i*88,12,0,Math.PI*2);ctx.fill();}
  ctx.restore();
  txt("من الفكرة إلى التطبيق",360,1050,31,"#cbd8ff",700);ctx.restore();
 }
 // Scene 4 — call to action
 if(t>=8.65){
  const p=ease.inOutCubic(clamp((t-8.65)/.7));ctx.save();ctx.globalAlpha=p;ctx.translate(0,(1-p)*30);
  txt("خلّك قريب من المستقبل",360,360,43,muted,600);
  txt("تابع المساوى تك",360,485,67,white,800);
  const g=ctx.createLinearGradient(110,0,610,0);g.addColorStop(0,blue);g.addColorStop(1,violet);
  round(112,590,496,104,32);ctx.fillStyle=g;ctx.fill();txt("تابعنا الآن",360,642,37,white,800);
  txt("نكتشف • نتعلّم • نطوّر",360,790,29,"#c9d5f5",600);
  txt("المساوى تك",360,1080,34,white,700);
  txt("نصنع معرفة… تفتح آفاقًا",360,1140,22,muted,500);
  ctx.restore();
 }
}
HB.boot(render,12,{fps:30,hazir:document.fonts.load("700 48px "+font)});
window.MOTION_META={duration:12,fps:30,audio:[
 {file:"./voiceover.mp3",at:0,gain:0},
 {file:"./assets/sounds/reveal.wav",at:0,gain:-18},
 {file:"./assets/sounds/swipe.wav",at:2.45,gain:-18},
 {file:"./assets/sounds/pop.wav",at:5.55,gain:-20},
 {file:"./assets/sounds/swipe.wav",at:8.65,gain:-18}
]};
