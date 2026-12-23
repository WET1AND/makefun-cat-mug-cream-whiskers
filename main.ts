// Revision after reading/checking the entry: 1024-square wordless prompt, import.meta.url path and 1 MiB guard verified, kept.
// TITLE: Cream on the Whiskers
// Concept: a plump ginger-and-white cat sits calmly beside a freshly knocked-over white mug, with one tiny dab of milky coffee on its whiskers as the tell.
// Why it won: from 6 visual concepts, the whisker dab adds a second laugh on top of the required "total-innocence face" and reads at thumbnail size.
// Runners-up: "Slow Blink Alibi" (loaf pose) was cute but static; "Paw on the Saucer" (trying to right the mug) muddied the calm-innocent brief.
// Runners-up: "Table's Edge Witness" low angle was dramatic but hid the cat's face; "Not Me, Never Was" (fish-shaped puddle) was too clever to read instantly.
// Composition: cat upright and centered on a honey-oak tabletop, mug on its side immediately to the left, glossy coffee crescent leading toward the foreground.
// Wordless rule: the story is carried only by the cat's wide eyes, the spilled coffee and the whisker dab; no caption, label, logo or lettering anywhere.
// Lighting and texture: warm golden window light from the left, soft kitchen bokeh, crisp focus on the eyes and the puddle reflection, realistic fur.
// Packaging note: image.jpg is supplied from this prompt and copied byte-for-byte to /output/entry.png; missing file throws before any write.
// Guard note: the script rejects an empty image.jpg and any file over 1048576 bytes (1 MiB) so the packaged entry stays within limits.
// Output: /output/entry.png; logs the copied byte count.
/*
IMAGE PROMPT:
Square 1024x1024 photorealistic-style candid photo, warm morning kitchen. A plump ginger-and-white house cat sits upright and calm on a honey-oak tabletop, perfectly centered, gazing straight at the camera with huge round innocent eyes and a faint slow-blink expression; a small dab of milky coffee clings to one white whisker. Just beside the cat on the left, a white ceramic mug lies on its side, freshly knocked over, dark coffee pooling and spreading in a glossy crescent across the wood toward the foreground, with a few coffee droplets near the table edge. Soft golden window light from the left, gentle bokeh of a kitchen behind with a linen curtain, a potted herb and a fruit bowl; shallow depth of field, crisp focus on the cat's eyes and the puddle reflection. Natural fur texture, realistic lighting, clean uncluttered square composition, story readable at a glance, absolutely no lettering, words, labels, logos, captions, watermarks or text anywhere in the image.
*/
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
const bytes = readFileSync(new URL("./image.jpg", import.meta.url));
if (bytes.length === 0) throw new Error("image.jpg is empty");
if (bytes.length > 1048576) throw new Error(`image.jpg exceeds 1 MiB: ${bytes.length} bytes`);
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.png", bytes);
console.log(`copied ${bytes.length} bytes to /output/entry.png`);
