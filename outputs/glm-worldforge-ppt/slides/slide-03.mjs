import { C, bg, kicker, title, note, card, footer } from "./theme.mjs";
export async function slide03(presentation, ctx) {
  const slide = presentation.slides.add(); bg(slide, ctx); kicker(slide, ctx, "SOLUTION");
  title(slide, ctx, "GLM WorldForge turns a brief into a playable, verifiable world.", 78, 820);
  const steps = ["Brief", "Plan", "Build", "Verify", "Repair", "Proof", "Deliver"];
  steps.forEach((s,i)=>{ const x=70+i*165; card(slide,ctx,x,265,125,96,i%2?C.gold:C.cyan,"#0b1420"); ctx.addText(slide,{x:x+8,y:286,w:109,h:30,text:s,fontSize:22,bold:true,align:"center",color:i%2?C.gold:C.cyan,typeface:ctx.fonts.title}); if(i<steps.length-1){ ctx.addShape(slide,{x:x+134,y:312,w:36,h:3,fill:C.line,line:ctx.line(C.line,0)}); } });
  card(slide,ctx,116,430,470,132,C.cyan,"#071b1f"); ctx.addText(slide,{x:144,y:454,w:410,h:30,text:"Replay Showcase",fontSize:26,bold:true,color:C.cyan,typeface:ctx.fonts.title}); note(slide,ctx,"Stable judging path: recorded GLM-style long-horizon trace, same parser, verifier, renderer, hash and proof pipeline.",144,496,392,48,C.text,19);
  card(slide,ctx,690,430,470,132,C.pink,"#1a0d19"); ctx.addText(slide,{x:718,y:454,w:410,h:30,text:"GLM Live",fontSize:26,bold:true,color:C.pink,typeface:ctx.fonts.title}); note(slide,ctx,"Optional real mode through Z.AI or Volcengine Ark OpenAI-compatible GLM-5.1 endpoint.",718,496,392,48,C.text,19);
  footer(slide, ctx, 3); return slide;
}
