import { readFileFromArgs } from "../../utils/read-file";

const input = await readFileFromArgs();

const ids = input.split("\n").map((str) => Number(str));
const map = new Map<number, number>();

ids.forEach((id) => {
  const count = map.getOrInsert(id, 0);
  map.set(id, count + 1);
});

// Parts 1 and 2 just require sorting DESC vs ASC
// Part 1 = b-a
// Part 2 = a-b
const sorted = [...map.entries()].sort((a, b) => {
  return a[1] - b[1];
});

const answer = sorted
  .slice(0, 3)
  .map((val) => val[0])
  .reduce((prev, curr) => prev * curr, 1);
console.log(answer);
