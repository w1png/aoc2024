import { readInput } from "../read";

function canTotal(values: number[], total: number) {
	if (values.length === 1 && values[0] === total) return true;

	const curr = values[values.length - 1]!;

	if (
		total % curr === 0 &&
		canTotal(values.slice(0, -1), Math.floor(total / curr))
	)
		return true;

	if (total > curr && canTotal(values.slice(0, -1), total - curr)) return true;

	return false;
}

function part1() {
	const input = readInput();

	let result = 0;
	for (const line of input.split("\n").slice(0, -1)) {
		const sp = line.split(": ");
		const total = parseInt(sp[0]!, 10);
		const values = sp[1]!.split(" ").map((v) => parseInt(v, 10));

		if (canTotal(values, total)) {
			result += total;
		}
	}

	return result;
}

function part2() {}

console.time("Part1");
console.log(part1());
console.timeEnd("Part1");

console.time("Part2");
console.log(part2());
console.timeEnd("Part2");
