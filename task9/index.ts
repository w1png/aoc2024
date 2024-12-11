import { readInput } from "../read";

function part1() {
	const input = readInput();
	let str: string[] = [];

	let n = 0;
	for (let i = 0; i < input.length - 1; i += 2) {
		const blocks = parseInt(input[i]!);
		const free = parseInt(input[i + 1]!);

		for (let j = 0; j < blocks; j++) {
			str.push(n.toString());
		}
		for (let j = 0; j < free; j++) {
			str.push(".");
		}

		n++;
	}
	for (let i = str.length - 1; i >= 0; i--) {
		if (str[i] === ".") continue;

		for (let j = 0; j < str.length; j++) {
			if (str[j] !== ".") continue;
			// @ts-ignore
			str[j] = str[i];
			str[i] = ".";
			break;
		}
	}
	str = str.filter((x) => x !== ".");
	let checksum = 0;

	for (let i = 0; i < str.length; i++) {
		checksum += i * parseInt(str[i]!);
	}

	return checksum;
}

function part2() {}

console.time("Part1");
console.log(part1());
console.timeEnd("Part1");

console.time("Part2");
console.log(part2());
console.timeEnd("Part2");
