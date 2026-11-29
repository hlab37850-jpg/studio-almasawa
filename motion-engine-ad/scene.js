/* High-energy vertical social promo for Almasawi Tech. Original motion graphics. */
const W=720,H=1280,canvas=document.querySelector("#film"),ctx=canvas.getContext("2d");
canvas.width=W;canvas.height=H;
const {clamp,ease}=HB;
const navy="#070b18",blue="#3478f6",violet="#a16cff",white="#f8faff",muted="#b8c5e4";
const font='"Noto Sans Arabic","Noto Naskh Arabic",sans-serif';
function rr(x,y,w,h,r=26){ctx.beginPath();ctx.roundRect(x,y,w,h,r);}
function text(s,x,y,size,color=white,weight=800,max=660){
 ctx.save();ctx.direction="rtl";ctx.textAlign="center";ctx.textBaseline="middle";ctx.font=weight+" "+size+"px "+font;ctx.fillStyle=color;ctx.shadowColor="rgba(52,120,246,.32)";ctx.shadowBlur=16;ctx.fillText(s,x,y,max);ctx.restore();
}
function panel(x,y,w,h,fill="rgba(255,255,255,.07)",stroke="rgba(153,177,235,.22)"){
 rr(x,y,w,h,24);ctx.fillStyle=fill;ctx.fill();ctx.lineWidth=2;ctx.strokeStyle=stroke;ctx.stroke();
}
function glow(x,y,r,color,alpha){
 const g=ctx.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,color.slice(0,-1)+","+alpha+")");g.addColorStop(1,"rgba(7,11,24,0)");ctx.fillStyle=g;ctx.fillRect(x-r,y-r,2*r,2*r);
}
function background(t){
 const g=ctx.createLinearGradient(0,0,W,H);g.addColorStop(0,"#111d3d");g.addColorStop(.52,navy);g.addColorStop(1,"#1b1035");ctx.fillStyle=g;ctx.fillRect(0,0,W,H);
 glow(100+Math.sin(t*1.4)*65,210,350,"rgba(52,120,246)",.3);glow(640,950+Math.cos(t)*55,390,"rgba(161,108,255)",.22);
 ctx.save();ctx.globalAlpha=.11;ctx.strokeStyle="#8ea6dc";ctx.lineWidth=1;
 for(let x=20;x<W;x+=48){ctx.beginPath();ctx.moveTo(x,0);ctx.lineTo(x,H);ctx.stroke();}
 for(let y=20;y<H;y+=48){ctx.beginPath();ctx.moveTo(0,y);ctx.lineTo(W,y);ctx.stroke();}ctx.restore();
}
function reveal(t,start,d=.55){return ease.outBack(clamp((t-start)/d));}
function render(t){
 background(t);
 // Hook: fast kinetic headline
 if(t<3.1){
  const p=reveal(t,0,.65);ctx.save();ctx.globalAlpha=clamp(t/.18);ctx.translate(0,(1-p)*95);
  text("هاتفك…",360,350,64,muted,700);
  text("أقوى مما تتخيّل",360,455,65,white,900);
  const g=ctx.createLinearGradient(100,0,620,0);g.addColorStop(0,blue);g.addColorStop(1,violet);
  rr(115,555,490,9,5);ctx.fillStyle=g;ctx.fill();
  text("اصنع مستقبلك من جوالك",360,660,30,"#d5e0ff",600);
  // orbiting tech nodes
  for(let i=0;i<8;i++){const a=t*1.4+i*Math.PI/4,x=360+Math.cos(a)*205,y=880+Math.sin(a)*100;ctx.beginPath();ctx.arc(x,y,5+(i%3)*2,0,Math.PI*2);ctx.fillStyle=i%2?violet:blue;ctx.fill();}
  ctx.restore();
 }
 // AI tools scene
 if(t>=3.1&&t<6.6){
  const p=reveal(t,3.1,.45);ctx.save();ctx.globalAlpha=p;ctx.translate(0,(1-p)*65);
  text("ذكاء اصطناعي",360,235,49,white,900);text("أدوات تختصر وقتك وتوسّع أفكارك",360,305,25,muted,500);
  const labels=["اكتشف أدوات جديدة","أنجز بذكاء أكبر","حوّل الفكرة إلى نتيجة"];
  labels.forEach((s,i)=>{const q=reveal(t,3.5+i*.22,.42),y=430+i*150;ctx.save();ctx.globalAlpha=q;ctx.translate((1-q)*120,0);panel(70,y,580,112);const grad=ctx.createLinearGradient(500,y,610,y+90);grad.addColorStop(0,blue);grad.addColorStop(1,violet);rr(535,y+20,72,72,20);ctx.fillStyle=grad;ctx.fill();text("✦",571,y+57,36);text(s,340,y+57,27,white,700);ctx.restore();});
  ctx.restore();
 }
 // coding scene
 if(t>=6.6&&t<10.2){
  const p=reveal(t,6.6,.45);ctx.save();ctx.globalAlpha=p;ctx.translate(0,(1-p)*55);
  text("تعلّم البرمجة",360,245,52,white,900);text("خطوة صغيرة… ومهارة تفتح أبوابًا",360,320,24,muted,500);
  panel(90,430,540,390,"rgba(8,15,34,.82)","rgba(105,143,230,.42)");
  const lines=["const idea = 'طموحك';","build(idea);","if (learn) {","  createFuture();","}"]; 
  lines.forEach((s,i)=>{ctx.save();ctx.direction="ltr";ctx.textAlign="left";ctx.font="600 25px monospace";ctx.fillStyle=[blue,violet,white,"#79d5ff",white][i];ctx.fillText(s,145,515+i*65);ctx.restore();});
  text("ابدأ من هاتفك",360,940,31,"#d9e4ff",700);ctx.restore();
 }
 // app creation
 if(t>=10.2&&t<14.2){
  const p=reveal(t,10.2,.5);ctx.save();ctx.globalAlpha=p;ctx.translate(0,(1-p)*55);
  text("حوّل أفكارك إلى تطبيقات",360,235,43,white,900);text("من التصوّر إلى مشروع يعمل",360,305,25,muted,500);
  ctx.save();ctx.translate(360,700);ctx.rotate(Math.sin(t*1.5)*.025);
  rr(-150,-280,300,560,48);ctx.fillStyle="#e5edff";ctx.fill();rr(-139,-269,278,538,38);ctx.fillStyle="#111b35";ctx.fill();
  rr(-88,-215,176,54,16);ctx.fillStyle="rgba(52,120,246,.35)";ctx.fill();text("تطبيقي",0,-188,24);
  for(let i=0;i<3;i++){panel(-100,-110+i*100,200,76,"rgba(255,255,255,.08)");ctx.beginPath();ctx.arc(66,-72+i*100,12,0,Math.PI*2);ctx.fillStyle=i===1?violet:blue;ctx.fill();}
  ctx.restore();text("فكرتك تستحق أن ترى النور",360,1080,29,"#dce5ff",700);ctx.restore();
 }
 // closing brand CTA
 if(t>=14.2){
  const p=ease.inOutCubic(clamp((t-14.2)/.7));ctx.save();ctx.globalAlpha=p;ctx.translate(0,(1-p)*35);
  text("اكتشف • تعلّم • طوّر",360,300,30,muted,600);
  text("المساوى تك",360,440,76,white,900);
  const g=ctx.createLinearGradient(100,0,620,0);g.addColorStop(0,blue);g.addColorStop(1,violet);
  rr(105,555,510,112,34);ctx.fillStyle=g;ctx.fill();text("تابعنا الآن",360,611,40,white,900);
  text("تقنية تفهمها… ومستقبل تصنعه",360,760,27,"#d9e2ff",600);
  text("المساوى تك",360,1035,34,white,800);
  text("نصنع معرفة… تفتح آفاقًا",360,1095,22,muted,500);ctx.restore();
 }
}
HB.boot(render,18,{fps:30,hazir:document.fonts.load("800 48px "+font)});
window.MOTION_META={duration:18,fps:30,audio:[
 {file:"./voiceover.mp3",at:0,gain:0},
 {file:"./assets/sounds/reveal.wav",at:0,gain:-16},
 {file:"./assets/sounds/swipe.wav",at:3.1,gain:-17},
 {file:"./assets/sounds/pop.wav",at:6.6,gain:-18},
 {file:"./assets/sounds/swipe.wav",at:10.2,gain:-17},
 {file:"./assets/sounds/reveal.wav",at:14.2,gain:-18}
]};
