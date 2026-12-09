// Writes one dog-written Yelp review to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";

// The vacuum, one star: the scream, the wrestle, the exile to the hallway.
const REVIEW =
  "★☆☆☆☆ The vacuum: one star. It screams, I scream back, we wrestle, and somehow I'm the one sent to the hallway. It's in the closet now. I sit by the closet. We both know who really won.";

// The gate: 1-200 chars of UTF-8, not only white space. Fail loud, never write a dud.
function gate(text) {
  const chars = [...text].length;
  if (chars < 1 || chars > 200 || text.trim() === "") {
    throw new Error(`review is ${chars} chars, outside the gate's 1-200`);
  }
}

gate(REVIEW);
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", REVIEW);
