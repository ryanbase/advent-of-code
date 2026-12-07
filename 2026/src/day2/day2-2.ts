import { readFileFromArgs } from "../../utils/read-file";

const input = await readFileFromArgs();

const indexes = new Map<string, number>([
  ["r", 0],
  ["o", 5],
  ["y", 4],
  ["g", 3],
  ["b", 2],
  ["v", 1],
]);

const pattern = new Map<string, number>([
  ["r", 0],
  ["o", 1],
  ["y", 2],
  ["g", 3],
  ["b", 4],
  ["v", 5],
]);

const program = input.split("");

const counts = [0, 0, 0, 0, 0, 0];

program.forEach((p) => {
  const pos = indexes.get(p)!;
  counts[pos] = counts[pos]! + 1;
});

const shortProgram: string[] = [];
counts.forEach((v, i) => {
  if (v === 0) {
    return;
  } else if (i === 0) {
    shortProgram.push("r");
  } else if (i === 1) {
    shortProgram.push("v");
  } else if (i === 2) {
    shortProgram.push("b");
  } else if (i === 3) {
    shortProgram.push("g");
  } else if (i === 4) {
    shortProgram.push("y");
  } else if (i === 5) {
    shortProgram.push("o");
  }
});

let currPos = "r";
let count = 0;

shortProgram.forEach((p) => {
  const p1 = pattern.get(currPos)!;
  const p2 = pattern.get(p)!;
  const diff = p2 === p1 ? 6 : p2 > p1 ? p2 - p1 : 6 - (p1 - p2);
  count += diff;

  const index = indexes.get(p)!;
  const n = counts[index]!;

  count += 6 * n - 6;
  currPos = p;
});

const result = count;
console.log(result);
