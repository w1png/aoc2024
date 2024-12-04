import { readInput } from "../read";

function part1() {
	const input = readInput();

	const lineChars = input
		.split("\n")
		.map((line) => line.split(""))
		.slice(0, -1);

	let xmasCount = 0;
	for (let i = 0; i < lineChars.length; i++) {
		for (let j = 0; j < lineChars[i]!.length; j++) {
			const char = lineChars[i]![j];
			if (char !== "X") continue;

			const horizontal =
				lineChars[i]![j + 1] === "M" &&
				lineChars[i]![j + 2] === "A" &&
				lineChars[i]![j + 3] === "S";

			const horizontalBackwards =
				lineChars[i]![j - 1] === "M" &&
				lineChars[i]![j - 2] === "A" &&
				lineChars[i]![j - 3] === "S";

			const vertical =
				lineChars[i + 1]?.[j] === "M" &&
				lineChars[i + 2]?.[j] === "A" &&
				lineChars[i + 3]?.[j] === "S";
			const verticalBackwards =
				lineChars[i - 1]?.[j] === "M" &&
				lineChars[i - 2]?.[j] === "A" &&
				lineChars[i - 3]?.[j] === "S";

			const diagonalTl =
				lineChars[i + 1]?.[j + 1] === "M" &&
				lineChars[i + 2]?.[j + 2] === "A" &&
				lineChars[i + 3]?.[j + 3] === "S";
			const diagonalTr =
				lineChars[i + 1]?.[j - 1] === "M" &&
				lineChars[i + 2]?.[j - 2] === "A" &&
				lineChars[i + 3]?.[j - 3] === "S";
			const diagonalBl =
				lineChars[i - 1]?.[j + 1] === "M" &&
				lineChars[i - 2]?.[j + 2] === "A" &&
				lineChars[i - 3]?.[j + 3] === "S";
			const diagonalBr =
				lineChars[i - 1]?.[j - 1] === "M" &&
				lineChars[i - 2]?.[j - 2] === "A" &&
				lineChars[i - 3]?.[j - 3] === "S";

			[
				horizontal,
				horizontalBackwards,
				vertical,
				verticalBackwards,
				diagonalTl,
				diagonalTr,
				diagonalBl,
				diagonalBr,
			].forEach((isXmas) => {
				if (isXmas) {
					xmasCount++;
				}
			});
		}
	}

	return xmasCount;
}

function part2() {
	const input = readInput();
	const lineChars = input
		.split("\n")
		.map((line) => line.split(""))
		.slice(0, -1);

	let xmasCount = 0;

	for (let i = 0; i < lineChars.length; i++) {
		for (let j = 0; j < lineChars[i]!.length; j++) {
			const char = lineChars[i]![j];
			if (char !== "M") continue;

			const diagonalTl =
				lineChars[i + 1]?.[j + 1] === "A" && lineChars[i + 2]?.[j + 2] === "S";
			const diagonalTlPair =
				lineChars[i]?.[j + 2] === "M" &&
				lineChars[i + 1]?.[j + 1] === "A" &&
				lineChars[i + 2]?.[j] === "S";
			const diagonalTlPairRev =
				lineChars[i]?.[j + 2] === "S" &&
				lineChars[i + 1]?.[j + 1] === "A" &&
				lineChars[i + 2]?.[j] === "M";

			const diagonalTr =
				lineChars[i - 1]?.[j - 1] === "A" && lineChars[i - 2]?.[j - 2] === "S";
			const diagonalTrPair =
				lineChars[i]?.[j - 2] === "M" &&
				lineChars[i - 1]?.[j - 1] === "A" &&
				lineChars[i - 2]?.[j] === "S";
			const diagonalTrPairRev =
				lineChars[i]?.[j - 2] === "S" &&
				lineChars[i - 1]?.[j - 1] === "A" &&
				lineChars[i - 2]?.[j] === "M";

			[
				diagonalTl && (diagonalTlPair || diagonalTlPairRev),
				diagonalTr && (diagonalTrPair || diagonalTrPairRev),
			].forEach((isXmas) => {
				if (isXmas) {
					xmasCount++;
				}
			});
		}
	}

	return xmasCount;
}

console.time("Part1");
console.log(part1());
console.timeEnd("Part1");

console.time("Part2");
console.log(part2());
console.timeEnd("Part2");
