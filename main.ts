// One Pound, One Perfect Banana Cake — writes the recipe to /output/entry.txt
import { mkdirSync, writeFileSync } from "node:fs";

const recipe = `ONE POUND, ONE PERFECT BANANA CAKE
1 lb (454g) each: plain flour, soft butter, caster sugar, eggs (about 8), very ripe bananas (4-5, black-speckled).
Cream butter and sugar 4 min until pale and fluffy. Beat in eggs one at a time, then mashed bananas with 1 tsp vanilla. Fold in flour with 2 tsp baking powder and 1/2 tsp salt, just until combined.
Pour into a greased 9-inch round tin. Bake at 350F (175C) for 55-60 min, until a skewer comes out clean and the top springs back. The crumb turns golden, tender and buttery, the kitchen smelling of caramelised banana.
VARIATIONS: Stir in 1/2 cup dark chocolate chips, or brown the butter first and add a pinch of cinnamon.
TIPS: 1) Use bananas so ripe they are nearly black — the flavour lives there. 2) Never overmix once the flour is in, or the crumb turns tough. 3) Cool 10 min in the tin, then on a rack, so it stays moist and rises evenly.`;

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", recipe, "utf8");
console.log(`wrote /output/entry.txt (${recipe.length} chars)`);
