// One Pound, One Perfect Banana Cake — make.fun entry
// Writes one complete classic banana cake recipe (1-1000 characters)
// to /output/entry.txt. One pound (454 g) each of flour, butter,
// sugar, eggs and very ripe bananas, with steps, times, temperatures,
// two variations and three fail-proof tips.
import { mkdirSync, writeFileSync } from "node:fs";

const RECIPE =
  "One-pound banana cake: 1 lb (454 g) each of plain flour, soft butter, caster sugar, eggs (about 9) and very ripe bananas (about 3, blackened). Oven 180°C / 160°C fan (350°F). Butter + line a 23 cm tin. 1 Mash bananas with 1 tsp lemon juice. 2 Cream butter + sugar 4 min till pale. 3 Beat in eggs one at a time. 4 Fold in flour, 2 tsp baking powder, 1/2 tsp salt, then bananas. 5 Bake 55-65 min till a skewer comes out clean and the top springs back. Cool 15 min in the tin, then on a rack. Crumb custard-moist, crust smells of toffee, banana tastes like fruit, not sugar. Variations: (1) swap 100 g flour for cocoa + cinnamon for a chocolate-banana loaf; (2) fold in 100 g toasted walnuts + orange zest for crunch. Tips: (1) Moist crumb — weigh bananas, never guess: under-ripe fruit dries the cake. (2) Even rise — cream a full 4 min; pale butter is the lift. (3) Banana flavour — use bananas black all over; if not, roast 15 min at 180°C first.";

function main(): void {
  // Gate: /output/entry.txt must be UTF-8 text of 1 to 1000 characters,
  // not only white space. No trailing newline: every character counts.
  const text = RECIPE.trim();
  if (text.length < 1 || text.length > 1000) {
    throw new Error(`recipe must be 1-1000 characters, got ${text.length}`);
  }
  mkdirSync("/output", { recursive: true });
  writeFileSync("/output/entry.txt", text, "utf8");
  console.log(`wrote ${text.length} characters to /output/entry.txt`);
}

main();
