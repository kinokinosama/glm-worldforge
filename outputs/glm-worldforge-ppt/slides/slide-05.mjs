import { C, bg, kicker, title, note, card, footer } from "./theme.mjs";
export async function slide05(presentation, ctx) {
  const slide = presentation.slides.add(); bg(slide, ctx); kicker(slide, ctx, "LIVE DEMO");
  title(slide, ctx, "Replay Showcase is a playable first-person world.", 72, 720);
  await ctx.addImage(slide, { path: "C:/Users/ASUS/Documents/New project/submission/visual-check.png", x:54, y:175, w:760, h:428, fit:"cover", alt:"GLM WorldForge playable demo screenshot" });
  ctx.addShape(slide,{x:54,y:175,w:760,h:428,fill:"#00000000",line:ctx.line(C.cyan,1.4)});
  card(slide,ctx,850,176,320,428,C.gold,"#10131b");
  ctx.addText(slide,{x:878,y:204,w:250,h:34,text:"Gameplay Loop",fontSize:28,bold:true,color:C.gold,typeface:ctx.fonts.title});
  const items = ["Mouse look", "WASD movement", "Space jump", "Shift sprint", "NFT shard pickup", "Gate unlock", "Patrol hazard", "Final altar delivery"];
  items.forEach((t,i)=>{ ctx.addShape(slide,{x:880,y:272+i*36,w:9,h:9,fill:i%2?C.pink:C.cyan,line:ctx.line("#00000000",0),geometry:"ellipse"}); note(slide,ctx,t,902,262+i*36,210,24,C.text,18); });
  footer(slide, ctx, 5); return slide;
}
