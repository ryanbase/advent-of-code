import { readFileFromArgs } from "../../utils/read-file";

const input = await readFileFromArgs();

const pattern = new Map<string, number>([
  ["r", 0],
  ["o", 1],
  ["y", 2],
  ["g", 3],
  ["b", 4],
  ["v", 5],
]);

const program = input.split("");

let currPos = "r";

let count = 0;

program.forEach((p) => {
  const p1 = pattern.get(currPos)!;
  const p2 = pattern.get(p)!;
  const diff = p2 === p1 ? 6 : p2 > p1 ? p2 - p1 : 6 - (p1 - p2);
  console.log(diff);
  count += diff;
  currPos = p;
});

console.log(count);
