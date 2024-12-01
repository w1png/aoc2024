import fs from "fs";

function readInput() {
	return fs.readFileSync(
		process.argv.includes("--example") ? "input-example.txt" : "input.txt",
		"utf8",
	);
}

function part1() {
	const input = readInput();
	const lines = input.split("\n");

	let leftArr: number[] = [];
	let rightArr: number[] = [];

	for (const line of lines) {
		const [left, right] = line.split(/\s+/);
		if (!left || !right) continue;
		leftArr.push(parseInt(left));
		rightArr.push(parseInt(right));
	}

	leftArr = leftArr.sort();
	rightArr = rightArr.sort();

	let totalDistance = 0;
	for (let i = 0; i < leftArr.length; i++) {
		totalDistance += Math.abs(leftArr[i]! - rightArr[i]!);
	}

	return totalDistance;
}

function part2() {
	const input = readInput();
	const lines = input.split("\n");

	const rightMap: Record<string, number> = {};

	for (const line of lines) {
		const [_, right] = line.split(/\s+/);
		if (!right) continue;

		if (!rightMap[right]) {
			rightMap[right] = 0;
		}
		rightMap[right]++;
	}

	let totalSimilarityScore = 0;
	for (const line of lines) {
		const [left, _] = line.split(/\s+/);
		if (!left) continue;
		let leftInt = parseInt(left);
		if (rightMap[left]) {
			totalSimilarityScore += rightMap[left] * leftInt;
		}
	}

	return totalSimilarityScore;
}

console.time("Part1");
console.log(part1());
console.timeEnd("Part1");

console.time("Part2");
console.log(part2());
console.timeEnd("Part2");

