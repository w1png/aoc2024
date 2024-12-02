import { readInput } from "../read";

function CheckIsSafe(numbers: [number | undefined, number, number]) {
	const prevNext = numbers[0];
	const prev = numbers[1];
	const curr = numbers[2];

	const diff = curr - prev;

	if (prevNext && (prev - prevNext) * diff < 0) {
		return false;
	}

	const absoluteDiff = Math.abs(diff);
	if (absoluteDiff < 1 || absoluteDiff > 3) {
		return false;
	}

	return true;
}

function part1() {
	const input = readInput();

	let safeReports = 0;

	for (const report of input.split("\n").slice(0, -1)) {
		const numbers = report.split(/\s+/).map(Number);

		let isSafe = true;

		for (let i = 1; i < numbers.length; i++) {
			if (!CheckIsSafe([numbers[i - 2], numbers[i - 1], numbers[i]])) {
				isSafe = false;
				break;
			}
		}

		if (isSafe) {
			safeReports++;
		}
	}

	return safeReports;
}

// This is a terrible brute force solution
function part2() {
	const input = readInput();

	let safeReports = 0;

	for (const report of input.split("\n").slice(0, -1)) {
		const numbers = report.split(/\s+/).map(Number);

		const numberGroups: number[][] = [numbers];
		for (let i = 0; i < numbers.length; i++) {
			const newNumbers = [...numbers];
			newNumbers.splice(i, 1);
			numberGroups.push(newNumbers);
		}

		for (const numberGroup of numberGroups) {
			let isNumberGroupSafe = true;
			for (let i = 1; i < numberGroup.length; i++) {
				if (
					!CheckIsSafe([numberGroup[i - 2], numberGroup[i - 1], numberGroup[i]])
				) {
					isNumberGroupSafe = false;
					break;
				}
			}

			if (isNumberGroupSafe) {
				safeReports++;
				break;
			}
		}
	}

	return safeReports;
}

console.time("Part1");
console.log(part1());
console.timeEnd("Part1");

console.time("Part2");
console.log(part2());
console.timeEnd("Part2");
