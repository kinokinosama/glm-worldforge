export const C = {
  bg: "#05070d",
  panel: "#0d1521",
  panel2: "#111b2a",
  cyan: "#16f2d1",
  gold: "#ffcc66",
  pink: "#ff4fd8",
  blue: "#8ab4f8",
  text: "#edf6ff",
  muted: "#9fb1c9",
  line: "#26384f",
  danger: "#ff5a5f",
  green: "#57ff92"
};
export function bg(slide, ctx) {
  ctx.addShape(slide, { x:0, y:0, w:1280, h:720, fill:C.bg, line:ctx.line("#00000000",0) });
  ctx.addShape(slide, { x:0, y:0, w:1280, h:720, fill:"#00000000", line:ctx.line("#00000000",0) });
  ctx.addShape(slide, { x:0, y:0, w:1280, h:6, fill:C.cyan, line:ctx.line("#00000000",0) });
  ctx.addShape(slide, { x:0, y:6, w:1280, h:2, fill:C.gold, line:ctx.line("#00000000",0) });
}
export function kicker(slide, ctx, text) {
  ctx.addShape(slide, { x:54, y:44, w:10, h:10, fill:C.cyan, line:ctx.line(C.cyan,0), geometry:"ellipse" });
  ctx.addText(slide, { x:76, y:35, w:420, h:28, text, fontSize:15, bold:true, color:C.cyan, typeface:ctx.fonts.body });
}
export function title(slide, ctx, text, y=72, w=760) {
  ctx.addText(slide, { x:54, y, w, h:104, text, fontSize:42, bold:true, color:C.text, typeface:ctx.fonts.title, insets:{left:0,right:0,top:0,bottom:0} });
}
export function note(slide, ctx, text, x, y, w, h, color=C.muted, size=21) {
  ctx.addText(slide, { x, y, w, h, text, fontSize:size, color, typeface:ctx.fonts.body, insets:{left:0,right:0,top:0,bottom:0} });
}
export function pill(slide, ctx, text, x, y, w, fill=C.cyan, color="#05070d") {
  ctx.addShape(slide, { x, y, w, h:34, fill, line:ctx.line(fill,0), geometry:"roundRect" });
  ctx.addText(slide, { x, y: y+6, w, h:22, text, fontSize:14, bold:true, align:"center", color, typeface:ctx.fonts.body });
}
export function card(slide, ctx, x, y, w, h, stroke=C.line, fill=C.panel) {
  ctx.addShape(slide, { x, y, w, h, fill, line:ctx.line(stroke,1.2), geometry:"roundRect" });
}
export function footer(slide, ctx, n) {
  ctx.addText(slide, { x:54, y:682, w:460, h:20, text:"GLM WorldForge / 智铸世界 · Z.AI Web3 x Long-Horizon Task", fontSize:11, color:"#6f829a", typeface:ctx.fonts.body });
  ctx.addText(slide, { x:1180, y:682, w:46, h:20, text:String(n).padStart(2,"0"), fontSize:12, bold:true, color:C.cyan, align:"right", typeface:ctx.fonts.body });
}
export function arrow(slide, ctx, x1, y1, x2, y2, color=C.cyan) {
  ctx.addShape(slide, { x:x1, y:y1, w:x2-x1, h:2, fill:color, line:ctx.line(color,0) });
  ctx.addShape(slide, { x:x2-8, y:y2-6, w:12, h:12, fill:color, line:ctx.line(color,0), geometry:"triangle" });
}
