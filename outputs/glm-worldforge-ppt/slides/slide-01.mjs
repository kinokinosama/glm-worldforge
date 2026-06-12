import { C, bg, kicker, title, note, pill, card, footer } from "./theme.mjs";
export async function slide01(presentation, ctx) {
  const slide = presentation.slides.add(); bg(slide, ctx); kicker(slide, ctx, "SUBMISSION DECK");
  ctx.addText(slide, { x:54, y:104, w:760, h:80, text:"GLM WorldForge", fontSize:62, bold:true, color:C.text, typeface:ctx.fonts.title });
  ctx.addText(slide, { x:56, y:184, w:520, h:40, text:"智铸世界", fontSize:30, bold:true, color:C.gold, typeface:ctx.fonts.title });
  note(slide, ctx, "A GLM-5.1 long-horizon Agent that turns one brief into a playable Web3 3D game world, validates the gameplay loop, and records traceable chain proof.", 58, 250, 710, 96, C.text, 25);
  pill(slide, ctx, "AI-Powered 3D World Builder", 58, 370, 250, C.cyan);
  pill(slide, ctx, "Replay Showcase", 324, 370, 178, C.gold);
  pill(slide, ctx, "GLM Live Optional", 516, 370, 190, C.pink, "#ffffff");
  card(slide, ctx, 840, 90, 340, 470, C.cyan, "#07101a");
  ctx.addText(slide, { x:872, y:124, w:276, h:48, text:"Track Fit", fontSize:26, bold:true, color:C.cyan, typeface:ctx.fonts.title });
  const items = ["Web3 x Long-Horizon Task", "Direction 02: 3D World Builder", "Playable first-person world", "Agent trace + Web3 proof", "Runnable demo, not PPT-only"];
  items.forEach((t,i)=>{ ctx.addShape(slide,{x:874,y:198+i*56,w:10,h:10,fill:i%2?C.gold:C.cyan,line:ctx.line("#00000000",0),geometry:"ellipse"}); note(slide,ctx,t,898,188+i*56,250,28,C.text,19); });
  footer(slide, ctx, 1); return slide;
}
