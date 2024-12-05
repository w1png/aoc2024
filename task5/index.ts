import { readInput } from "../read";

function part1() {
	const input = readInput();

	const n: number[][] = [];
	const rules: ((a: number, b: number) => number)[] = [];

	let inputs = true;
	for (const line of input.split("\n")) {
		if (line === "") {
			inputs = false;
			continue;
		}

		if (!inputs) {
			n.push(line.split(",").map(Number));
			continue;
		}

		const [less, more] = line.split("|").map(Number);
		rules.push((a, b) => {
			if (a === less && b === more) {
				return -1;
			}

			return 0;
		});
	}

	let total = 0;
	for (const l of n) {
		let wasChanged = false;

		for (let i = 0; i < l.length - 2; i++) {
			const a = l[i + 1]!;
			const b = l[i]!;

			for (const rule of rules) {
				if (rule(a, b) === -1) {
					wasChanged = true;
					break;
				}
			}

			if (wasChanged) break;
		}

		if (!wasChanged) {
			total += l[Math.floor(l.length / 2)]!;
		}
	}

	return total;
}

function part2() {
	const input = readInput();

	const n: number[][] = [];
	const rules: ((a: number, b: number) => number)[] = [];

	let inputs = true;
	for (const line of input.split("\n")) {
		if (line === "") {
			inputs = false;
			continue;
		}

		if (!inputs) {
			n.push(line.split(",").map(Number));
			continue;
		}

		const [less, more] = line.split("|").map(Number);
		rules.push((a, b) => {
			if (a === less && b === more) {
				return -1;
			}

			return 0;
		});
	}

	let total = 0;
	for (const l of n) {
		let wasChanged = false;
		const sorted = [...l].sort((a, b) => {
			for (const rule of rules) {
				if (rule(a, b) === -1) {
					wasChanged = true;
					return -1;
				}
				continue;
			}
			return 0;
		});
		if (wasChanged) {
			total += sorted[Math.floor(sorted.length / 2)]!;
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
