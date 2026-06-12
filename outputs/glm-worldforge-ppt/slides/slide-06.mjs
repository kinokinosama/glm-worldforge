import { C, bg, kicker, title, note, card, footer } from "./theme.mjs";
export async function slide06(presentation, ctx) {
  const slide = presentation.slides.add(); bg(slide, ctx); kicker(slide, ctx, "TECH ARCHITECTURE");
  title(slide, ctx, "A fixed schema keeps model creativity executable.", 76, 800);
  const nodes = [
    [70,230,"React Console",C.cyan], [300,230,"Express Agent + SSE",C.gold], [565,230,"GLM-5.1 / Replay",C.pink], [830,230,"World Schema",C.blue], [1045,230,"Verifier",C.green],
    [210,430,"R3F First-Person World",C.cyan], [510,430,"SHA-256 Scene Hash",C.gold], [800,430,"WorldRegistry",C.pink], [1045,430,"Trace + Proof",C.green]
  ];
  nodes.forEach(([x,y,t,c])=>{ card(slide,ctx,x,y,170,70,c,"#0b1420"); ctx.addText(slide,{x:x+10,y:y+18,w:150,h:30,text:t,fontSize:17,bold:true,align:"center",color:c,typeface:ctx.fonts.body}); });
  [[240,265,300],[470,265,565],[735,265,830],[1000,265,1045],[380,430,510],[680,430,800],[970,430,1045]].forEach(([x1,y,x2])=>ctx.addShape(slide,{x:x1,y,w:x2-x1,h:3,fill:C.line,line:ctx.line(C.line,0)}));
  note(slide,ctx,"World package schema: theme, layout, zones, spawn, goal, objects, collectibles, enemies, gates, chainArtifacts, gameplay, validation, metadata.",92,570,1040,44,C.muted,18);
  footer(slide, ctx, 6); return slide;
}
