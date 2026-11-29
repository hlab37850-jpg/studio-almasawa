/* Original 18-second vertical campaign for Almasawi Tech: mobile-first creator journey. */
const W=720,H=1280,canvas=document.querySelector("#film"),ctx=canvas.getContext("2d");
canvas.width=W;canvas.height=H;
const {clamp,ease}=HB;
const C={navy:"#070b18",blue:"#3478f6",cyan:"#5ce1e6",violet:"#a16cff",white:"#f8faff",muted:"#b9c8e8",green:"#7cf0b0"};
const font='"Noto Sans Arabic","Noto Naskh Arabic",sans-serif';
function rr(x,y,w,h,r=26){ctx.beginPath();ctx.roundRect(x,y,w,h,r);}
function txt(s,x,y,size,color=C.white,weight=800,max=650){
 ctx.save();ctx.direction="rtl";ctx.textAlign="center";ctx.textBaseline="middle";
 ctx.font=weight+" "+size+"px "+font;ctx.fillStyle=color;ctx.shadowColor="rgba(52,120,246,.28)";
 ctx.shadowBlur=14;ctx.fillText(s,x,y,max);ctx.restore();
}
function panel(x,y,w,h,fill="rgba(255,255,255,.07)",stroke="rgba(150,180,240,.22)",r=24){
 rr(x,y,w,h,r);ctx.fillStyle=fill;ctx.fill();ctx.lineWidth=2;ctx.strokeStyle=stroke;ctx.stroke();
}
function glow(x,y,r,color,a){
 const g=ctx.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,color.replace(")",","+a+")").replace("rgb","rgba"));g.addColorStop(1,"rgba(7,11,24,0)");
 ctx.fillStyle=g;ctx.fillRect(x-r,y-r,r*2,r*2);
}
function bg(t){
 const g=ctx.createLinearGradient(0,0,W,H);g.addColorStop(0,"#101e40");g.addColorStop(.55,C.navy);g.addColorStop(1,"#1c1035");
 ctx.fillStyle=g;ctx.fillRect(0,0,W,H);
 glow(115+Math.sin(t*1.2)*60,245,340,"rgb(52,120,246)",.28);
 glow(610,970+Math.cos(t)*50,390,"rgb(161,108,255)",.2);
 ctx.save();ctx.globalAlpha=.075;ctx.strokeStyle="#a9c0f5";ctx.lineWidth=1;
 for(let x=24;x<W;x+=48){ctx.beginPath();ctx.moveTo(x,0);ctx.lineTo(x,H);ctx.stroke();}
 for(let y=24;y<H;y+=48){ctx.beginPath();ctx.moveTo(0,y);ctx.lineTo(W,y);ctx.stroke();}
 ctx.restore();
}
function pop(t,s,d=.45){return ease.outBack(clamp((t-s)/d));}
function pill(x,y,w,label,color=C.blue){
 panel(x,y,w,54,"rgba(255,255,255,.06)","rgba(255,255,255,.16)",27);
 ctx.beginPath();ctx.arc(x+w-28,y+27,7,0,Math.PI*2);ctx.fillStyle=color;ctx.fill();
 txt(label,x+w/2-7,y+27,20,C.white,700,w-58);
}
function phone(x,y,scale,t){
 ctx.save();ctx.translate(x,y);ctx.scale(scale,scale);ctx.rotate(Math.sin(t*1.6)*.018);
 rr(-132,-245,264,490,40);ctx.fillStyle="#eaf1ff";ctx.fill();
 rr(-122,-235,244,470,32);ctx.fillStyle="#101a32";ctx.fill();
 rr(-42,-224,84,14,8);ctx.fillStyle="#263655";ctx.fill();
 rr(-94,-174,188,74,18);ctx.fillStyle="rgba(52,120,246,.28)";ctx.fill();
 txt("استوديو أفكارك",0,-138,18,C.white,700);
 for(let i=0;i<3;i++){
   panel(-92,-70+i*92,184,70,"rgba(255,255,255,.075)","rgba(255,255,255,.13)",16);
   rr(-73,-51+i*92,38,32,9);ctx.fillStyle=[C.blue,C.violet,C.cyan][i];ctx.fill();
   ctx.fillStyle="rgba(230,239,255,.8)";rr(-22,-48+i*92,95,8,4);ctx.fill();
   ctx.fillStyle="rgba(180,198,232,.45)";rr(-22,-29+i*92,68,6,3);ctx.fill();
 }
 ctx.restore();
}
function render(t){
 bg(t);
 // 0.0–2.7: bold hook
 if(t<2.7){
  const p=pop(t,0,.65);ctx.save();ctx.globalAlpha=clamp(t/.15);ctx.translate(0,(1-p)*70);
  txt("لا تنتظر جهازًا أقوى",360,330,38,C.muted,700);
  txt("ابدأ من هاتفك!",360,430,68,C.white,900);
  const gr=ctx.createLinearGradient(120,0,600,0);gr.addColorStop(0,C.cyan);gr.addColorStop(.5,C.blue);gr.addColorStop(1,C.violet);
  rr(120,510,480,9,5);ctx.fillStyle=gr;ctx.fill();
  phone(360,850,.72,t);
  pill(205,1120,310,"رحلتك التقنية تبدأ الآن",C.cyan);
  ctx.restore();
 }
 // 2.7–5.7: AI ideation
 if(t>=2.7&&t<5.7){
  const p=pop(t,2.7,.4);ctx.save();ctx.globalAlpha=p;ctx.translate(0,(1-p)*55);
  txt("الفكرة تبدأ بسؤال",360,230,49,C.white,900);
  panel(70,350,580,330,"rgba(8,17,39,.76)","rgba(92,225,230,.35)",30);
  txt("اكتب فكرتك…",360,425,29,C.muted,600);
  panel(115,485,490,100,"rgba(52,120,246,.18)","rgba(92,225,230,.55)",20);
  txt("والذكاء الاصطناعي يساعدك",360,535,25,C.white,700);
  for(let i=0;i<3;i++){const a=t*2+i*2.1;ctx.save();ctx.translate(210+i*150,820+Math.sin(a)*22);ctx.rotate(a*.12);panel(-48,-48,96,96,"rgba(255,255,255,.08)","rgba(161,108,255,.5)",24);txt(["✦","✧","⌘"][i],0,0,45,[C.cyan,C.violet,C.blue][i],900);ctx.restore();}
  txt("خطط • صمّم • أنجز",360,1010,31,C.muted,700);ctx.restore();
 }
 // 5.7–9.1: code
 if(t>=5.7&&t<9.1){
  const p=pop(t,5.7,.4);ctx.save();ctx.globalAlpha=p;ctx.translate(0,(1-p)*50);
  txt("تعلّم البرمجة",360,225,53,C.white,900);
  txt("كل تطبيق عظيم بدأ بسطر",360,300,25,C.muted,600);
  panel(65,400,590,430,"rgba(5,12,27,.9)","rgba(92,225,230,.3)",28);
  pill(100,425,145,"CODE LAB",C.green);
  const lines=["const dream = true;","function buildApp() {","  learn();","  create();","  return future;","}"];
  lines.forEach((s,i)=>{ctx.save();ctx.direction="ltr";ctx.textAlign="left";ctx.font="600 22px monospace";ctx.fillStyle=[C.cyan,C.violet,C.white,C.green,C.white,C.cyan][i];ctx.fillText(s,112,535+i*48);ctx.restore();});
  txt("تعلّم خطوة… وطبّق خطوة",360,960,28,C.muted,700);ctx.restore();
 }
 // 9.1–13.0: build a real app concept
 if(t>=9.1&&t<13){
  const p=pop(t,9.1,.45);ctx.save();ctx.globalAlpha=p;ctx.translate(0,(1-p)*50);
  txt("حوّل مهارتك إلى تطبيق",360,225,43,C.white,900);
  txt("من شاشة هاتفك إلى مشروعك",360,295,24,C.muted,600);
  phone(360,720,.83,t);
  pill(180,1090,360,"صمّم • اختبر • أطلق",C.violet);
  ctx.restore();
 }
 // 13–15.2: launch beat
 if(t>=13&&t<15.2){
  const p=pop(t,13,.38);ctx.save();ctx.globalAlpha=p;
  txt("فكرتك تستحق أن تُرى",360,370,46,C.white,900);
  for(let i=0;i<5;i++){const x=360+(i-2)*100;const q=clamp((t-13)*1.5-i*.12);ctx.save();ctx.globalAlpha=q;ctx.translate(x,650);ctx.rotate((i-2)*.12);panel(-35,-48,70,96,"rgba(52,120,246,.22)","rgba(92,225,230,.5)",16);txt("✓",0,0,36,C.green,900);ctx.restore();}
  txt("انشر عملك… وواصل التطوير",360,850,29,C.muted,700);ctx.restore();
 }
 // 15.2–18: brand CTA
 if(t>=15.2){
  const p=ease.inOutCubic(clamp((t-15.2)/.55));ctx.save();ctx.globalAlpha=p;ctx.translate(0,(1-p)*35);
  txt("اكتشف • تعلّم • طوّر",360,270,29,C.muted,600);
  txt("المساوى تك",360,420,76,C.white,900);
  const gr=ctx.createLinearGradient(100,0,620,0);gr.addColorStop(0,C.cyan);gr.addColorStop(.5,C.blue);gr.addColorStop(1,C.violet);
  rr(105,545,510,112,32);ctx.fillStyle=gr;ctx.fill();txt("تابعنا الآن",360,601,40,C.white,900);
  txt("التقنية بين يديك",360,770,34,C.white,700);
  txt("وابدأ بصناعة مستقبلك",360,830,26,C.muted,600);
  ctx.restore();
 }
}
HB.boot(render,18,{fps:30,hazir:document.fonts.load("800 48px "+font)});
window.MOTION_META={duration:18,fps:30,audio:[
 {file:"./voiceover.mp3",at:0,gain:0},
 {file:"./assets/sounds/reveal.wav",at:0,gain:-17},
 {file:"./assets/sounds/swipe.wav",at:2.7,gain:-18},
 {file:"./assets/sounds/pop.wav",at:5.7,gain:-18},
 {file:"./assets/sounds/swipe.wav",at:9.1,gain:-18},
 {file:"./assets/sounds/reveal.wav",at:13,gain:-18},
 {file:"./assets/sounds/pop.wav",at:15.2,gain:-19}
]};
