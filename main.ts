// Donut Duel: The 1 kg High-Protein Recipe
// Writes one complete donut recipe for 1 kg of high-protein flour to
// /output/entry.txt. Gate: UTF-8 text, 1-1000 characters.
import { mkdirSync, writeFileSync } from "node:fs";

const RECIPE = `Golden Cloud Donuts — 1 kg high-protein flour
Dough: 1000 g high-protein flour, 12 g instant yeast, 120 g sugar, 18 g salt, 2 large eggs (100 g), 300 ml warm milk (35°C), 150 ml warm water, 80 g soft butter, 1 tsp vanilla (55% hydration).
1. Whisk flour, yeast, sugar, salt. Add eggs, milk, water, vanilla; knead 8 min until smooth, then knead in butter 7 min until soft and stretchy. Rest 10 min so the gluten relaxes.
2. Proof 60 min, covered, until doubled. Roll 1.5 cm thick, cut 8 cm rings, proof 30 min until puffy.
3. Fry at 175°C, 60-75 sec a side, until deep golden. Drain on a rack.
Toppings: (1) Vanilla glaze — 200 g icing sugar, 3 tbsp milk, vanilla; dip warm donuts. (2) Cinnamon sugar — 150 g sugar + 2 tsp cinnamon; toss butter-brushed warm donuts.
Tips: (1) Hold oil at 175°C — cooler soaks greasy, hotter browns raw centres. (2) Never over-proof: puffy, not collapsed, or rings deflate in the fryer. (3) Fry small batches so the oil stays hot; eat the same day.`;

const out = "/output/entry.txt";
const text = RECIPE.trim() + "\n";
if (text.length < 1 || text.length > 1000) {
  throw new Error(`entry must be 1-1000 characters, got ${text.length}`);
}
// The brief requires every ingredient and both toppings to be named: fail
// loudly instead of submitting an incomplete recipe.
const required = ["flour", "yeast", "sugar", "salt", "eggs", "milk", "butter", "Vanilla glaze", "Cinnamon sugar"];
for (const word of required) {
  if (!text.includes(word)) throw new Error(`recipe is missing required item: ${word}`);
}
mkdirSync("/output", { recursive: true });
writeFileSync(out, text, "utf8");
console.log(`wrote ${out} (${text.length} characters)`);
