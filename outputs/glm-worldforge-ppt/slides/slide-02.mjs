import { C, bg, kicker, title, note, card, footer } from "./theme.mjs";
export async function slide02(presentation, ctx) {
  const slide = presentation.slides.add(); bg(slide, ctx); kicker(slide, ctx, "PROBLEM");
  title(slide, ctx, "Web3 worlds need a production chain, not a static generation.", 78, 820);
  note(slide, ctx, "Most AI 3D demos stop after one model, image, or scene. A Web3 game world needs planning, interaction, validation, export, and chain evidence.", 58, 205, 820, 72, C.muted, 22);
  const cols = [
    ["Static scene", "Looks good once, but cannot prove gameplay, ownership, or delivery."],
    ["Fragmented workflow", "Design, code, validation, Web3 proof, and docs are usually separate tools."],
    ["Judging risk", "A live model call may fail or run slowly during a three-minute demo."]
  ];
  cols.forEach((c,i)=>{ const x=58+i*390; card(slide,ctx,x,340,340,190,i===1?C.pink:C.line,"#0b1420"); ctx.addText(slide,{x:x+24,y:366,w:280,h:32,text:c[0],fontSize:25,bold:true,color:i===1?C.pink:C.cyan,typeface:ctx.fonts.title}); note(slide,ctx,c[1],x+24,y:418,w:286,h:86,C.text,20); });
  footer(slide, ctx, 2); return slide;
}
