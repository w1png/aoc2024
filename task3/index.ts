import { readInput } from "../read";

function getMulArgs(mul: string): [number, number] {
	const [_, a, b] = mul.match(/mul\((\d+),(\d+)\)/) as unknown as number[];

	return [a, b];
}

function part1() {
	const input = readInput();
	const muls = input.match(/mul\(\d+,\d+\)/g);
	if (!muls) throw new Error("No muls found");

	let total = 0;
	for (const mul of muls) {
		const [a, b] = getMulArgs(mul);
		total += a * b;
	}

	return total;
}

function part2() {
	const input = readInput(true);
	const instructions = input.match(/(mul\(\d+,\d+\))|(do\(\))|(don't\(\))/g);
	if (!instructions) throw new Error("No muls found");

	let total = 0;
	let active = true;
	for (const inst of instructions) {
		if (inst === "don't()") {
			active = false;
			continue;
		}

		if (inst === "do()") {
			active = true;
			continue;
		}

		const [a, b] = getMulArgs(inst);
		if (active) {
			total += a * b;
		}
	}

	return total;
}

console.time("Part1");
console.log(part1());
console.timeEnd("Part1");

console.time("Part2");
console.log(part2());
console.timeEnd("Part2");
