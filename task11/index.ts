import { readInput } from "../read";

function part1() {
	let stones = readInput()
		.split(" ")
		.map((s) => parseInt(s));

	for (let b = 0; b < 25; b++) {
		let newStones: typeof stones = [];
		for (let i = 0; i < stones.length; i++) {
			const stone = stones[i]!;

			const str = stone.toString();
			const length = str.length;

			if (stone === 0) {
				newStones.push(1);
			} else if (length % 2 === 0) {
				newStones.push(parseInt(str.slice(0, length / 2)));
				newStones.push(parseInt(str.slice(length / 2)));
			} else {
				newStones.push(stone * 2024);
			}
		}
		stones = newStones;
	}

	return stones.length;
}

function part2() {
	let stones = readInput()
		.split(" ")
		.map((s) => parseInt(s));

	let stonesMap: Map<number, number> = new Map();
	for (let i = 0; i < stones.length; i++) {
		stonesMap.set(stones[i]!, 1);
	}

	for (let b = 0; b < 75; b++) {
		let newStonesMap: typeof stonesMap = new Map();
		for (const [stone, count] of stonesMap) {
			const str = stone.toString();
			const length = str.length;

			if (stone === 0) {
				newStonesMap.set(1, (newStonesMap.get(1) ?? 0) + count);
				continue;
			}
			if (length % 2 === 0) {
				const firstHalf = parseInt(str.slice(0, length / 2));
				const secondHalf = parseInt(str.slice(length / 2));
				newStonesMap.set(firstHalf, (newStonesMap.get(firstHalf) ?? 0) + count);
				newStonesMap.set(
					secondHalf,
					(newStonesMap.get(secondHalf) ?? 0) + count,
				);

				continue;
			}

			newStonesMap.set(
				stone * 2024,
				(newStonesMap.get(stone * 2024) ?? 0) + count,
			);
		}
		stonesMap = newStonesMap;
	}

	let result = 0;
	for (let [_, count] of stonesMap) {
		result += count;
	}
	return result;
}

console.time("Part1");
console.log(part1());
console.timeEnd("Part1");

console.time("Part2");
console.log(part2());
console.timeEnd("Part2");
