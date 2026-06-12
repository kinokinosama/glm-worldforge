import { C, bg, kicker, title, note, card, footer } from "./theme.mjs";
export async function slide07(presentation, ctx) {
  const slide = presentation.slides.add(); bg(slide, ctx); kicker(slide, ctx, "WEB3 PROOF");
  title(slide, ctx, "World delivery is backed by traceable proof artifacts.", 78, 820);
  const proofs = [
    ["WorldRegistry.sol", "Solidity registry stores creator, sceneHash, metadataURI, createdAt."],
    ["local-chain-proof.json", "Reproducible Hardhat proof with contract address, tx hash, world id."],
    ["sample-long-horizon-trace.json", "Agent events: plan, tool calls, validation, deploy, delivery."],
    ["visual-check.png", "Browser-level proof that the playable 3D world rendered."]
  ];
  proofs.forEach((p,i)=>{ const x=i%2?665:70; const y=i<2?235:425; card(slide,ctx,x,y,520,120,i%2?C.gold:C.cyan,"#0b1420"); ctx.addText(slide,{x:x+24,y:y+24,w:460,h:28,text:p[0],fontSize:24,bold:true,color:i%2?C.gold:C.cyan,typeface:ctx.fonts.title}); note(slide,ctx,p[1],x+24,y+64,452,40,C.text,18); });
  note(slide,ctx,"Safety boundary: Replay never broadcasts public-chain transactions. Testnet writes require explicit backend-only RPC, private key, chain id, and registry configuration.",88,604,1010,44,C.muted,18);
  footer(slide, ctx, 7); return slide;
}
