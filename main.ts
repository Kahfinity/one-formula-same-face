import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const FORMULA = [
  'TEMPLATE (swap {FACE} for any char): "{FACE}. {STYLE}. {LIGHT}. {CAMERA=85mm bust}, {POSE=3/4 turn}, {WARDROBE=charcoal coat}, {SCENE=concrete studio}. Lock face & light."',
  "STYLE: 35mm film still; slate/ochre/charcoal; fine grain, crisp texture.",
  "LIGHT: 45° left 4200K softbox key, 135° right 6200K rim, 3:1 contrast.",
  "FACE (Nadia Sato): heart jaw, wide-set almond eyes, flat thick brows, straight nose + bridge mole, full lower lip, matte olive skin w/ pores, low widow's peak, black chin bob.",
  "3 SCENES (Nadia+STYLE+LIGHT | CAMERA, POSE, WARDROBE, SCENE):",
  "1) 50mm mid, holding mug, ochre knit, rainy cafe",
  "2) 85mm close, shoulder glance, slate trench, subway",
  "3) 35mm waist-up, sketching, charcoal blazer, loft",
  "QA (Pass / Fail):",
  "- Eye shape: wide-set almond / round",
  "- Hands: 5 natural fingers / fused-extra",
  "- Likeness: mole, flat brows, jaw / lookalike",
  "- Light dir: L warm key + R cool rim / flipped-flat",
  "- Palette: slate/ochre/charcoal / neon-orange creep",
  "- Texture: fine grain & pores / waxy-noisy",
].join("\n");

function main(): void {
  const charCount = [...FORMULA].length;
  if (charCount < 1 || charCount > 1000) {
    throw new Error(`Entry length out of bounds: ${charCount}`);
  }
  const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
  mkdirSync(outputDir, { recursive: true });
  writeFileSync(join(outputDir, "entry.txt"), FORMULA, "utf8");
}

main();
