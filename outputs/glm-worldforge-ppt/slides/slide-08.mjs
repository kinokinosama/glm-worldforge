import { C, bg, kicker, title, note, pill, card, footer } from "./theme.mjs";
export async function slide08(presentation, ctx) {
  const slide = presentation.slides.add(); bg(slide, ctx); kicker(slide, ctx, "SUBMISSION READY");
  title(slide, ctx, "Runnable demo, GitHub evidence, and a clear judging path.", 78, 840);
  card(slide,ctx,70,235,330,250,C.cyan,"#071b1f"); ctx.addText(slide,{x:98,y:265,w:260,h:30,text:"What to show",fontSize:27,bold:true,color:C.cyan,typeface:ctx.fonts.title}); note(slide,ctx,"1. Run Replay Showcase\n2. Show Agent Timeline\n3. Play first-person world\n4. Show Delivery + proof files",98,326,248,110,C.text,19);
  card(slide,ctx,475,235,330,250,C.gold,"#19150b"); ctx.addText(slide,{x:503,y:265,w:260,h:30,text:"What GLM does",fontSize:27,bold:true,color:C.gold,typeface:ctx.fonts.title}); note(slide,ctx,"GLM-5.1 acts as planner and structured world generator. Replay preserves a stable long-horizon trace; GLM Live calls Ark/Z.AI when configured.",503,326,250,112,C.text,19);
  card(slide,ctx,880,235,330,250,C.pink,"#1a0d19"); ctx.addText(slide,{x:908,y:265,w:260,h:30,text:"Team",fontSize:27,bold:true,color:C.pink,typeface:ctx.fonts.title}); note(slide,ctx,"黄传杰\nFounder / Full-stack & Agent Developer\nETH: 0xca7694...c64d65F\nWeChat: chuanjiehuang",908,326,250,126,C.text,18);
  pill(slide,ctx,"Demo URL: http://localhost:5173",70,550,310,C.cyan);
  pill(slide,ctx,"Repo includes README / Proposal / Submission",410,550,420,C.gold);
  pill(slide,ctx,"Default proof: local Hardhat chain",860,550,300,C.pink,"#ffffff");
  footer(slide, ctx, 8); return slide;
}
