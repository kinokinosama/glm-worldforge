import { C, bg, kicker, title, note, card, footer } from "./theme.mjs";
export async function slide04(presentation, ctx) {
  const slide = presentation.slides.add(); bg(slide, ctx); kicker(slide, ctx, "LONG-HORIZON AGENT");
  title(slide, ctx, "The demo shows autonomous execution, not a one-shot API call.", 78, 820);
  const lanes = [
    ["1", "Task Decomposition", "Plan world zones, gameplay loop, tools, validation, delivery."],
    ["2", "Tool Calls", "Generate schema, build objects, compute hashes, prepare proof."],
    ["3", "Validation / Repair", "Check zones, collectibles, gate requirements, playable loop."],
    ["4", "Delivery", "Export scene JSON, trace, screenshot, and local-chain proof."]
  ];
  lanes.forEach((l,i)=>{ const y=215+i*96; ctx.addText(slide,{x:74,y:y+6,w:42,h:42,text:l[0],fontSize:24,bold:true,align:"center",color:"#05070d",fill:i%2?C.gold:C.cyan,line:ctx.line("#00000000",0),typeface:ctx.fonts.body}); ctx.addText(slide,{x:140,y:y,w:330,h:34,text:l[1],fontSize:24,bold:true,color:i%2?C.gold:C.cyan,typeface:ctx.fonts.title}); note(slide,ctx,l[2],140,y+38,760,34,C.text,18); });
  card(slide,ctx,940,214,220,380,C.cyan,"#07101a"); ctx.addText(slide,{x:966,y:246,w:170,h:60,text:"Trace evidence",fontSize:28,bold:true,color:C.text,typeface:ctx.fonts.title}); note(slide,ctx,"sample-long-horizon-trace.json\nreal-glm-long-horizon-trace.json\nglm-connection-check.json",966,340,164,130,C.muted,17);
  footer(slide, ctx, 4); return slide;
}
