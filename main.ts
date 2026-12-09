// Writes one dog-written Yelp review to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";

const REVIEW =
  "★☆☆☆☆ The vacuum: one star. It screams, I scream back, we wrestle, and somehow I am the one sent to the hallway. It's in the closet now and I'm on the couch. We both know who really won.";

// The gate: 1-200 chars of UTF-8, not only white space. Fail loud, never write a dud.
if (!(REVIEW.length >= 1 && REVIEW.length <= 200 && REVIEW.trim().length > 0)) {
  throw new Error(`review is ${REVIEW.length} chars, outside the gate's 1-200`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", REVIEW);
