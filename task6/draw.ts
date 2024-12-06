import { readInput } from "../read";

type Direction = "up" | "down" | "left" | "right";

const dirMap: Record<string, Direction> = {
	"^": "up",
	">": "right",
	"<": "left",
	v: "down",
};

const dirReverseMap: Record<Direction, string> = {
	up: "^",
	right: ">",
	left: "<",
	down: "v",
};

const rightRotationMap: Record<Direction, Direction> = {
	up: "right",
	right: "down",
	down: "left",
	left: "up",
};

export async function part1draw() {
	const input = readInput();

	const map: string[][] = [];

	let dir: Direction = "right";
	let startPosition = {
		x: 0,
		y: 0,
	};

	for (let i = 0; i < input.split("\n").length; i++) {
		const line = input.split("\n")[i]!;
		const cells = line.split("");
		map.push([]);
		for (let j = 0; j < cells.length; j++) {
			const cell = cells[j]!;

			if (dirMap[cell]) {
				dir = dirMap[cell];
				startPosition = {
					x: j,
					y: i,
				};

				map[map.length - 1]!.push(".");
				continue;
			}

			map[map.length - 1]!.push(cell);
		}
	}

	let done = false;
	let isExample = process.argv.includes("--example");

	let uniqueSteps: Set<string> = new Set();
	while (!done) {
		console.log(
			"Start:",
			startPosition,
			"Dir:",
			dir,
			"Unique:",
			uniqueSteps.size,
		);

		try {
			if (isExample) {
				console.clear();
				for (let i = 0; i < map.length; i++) {
					const line = map[i]!;
					for (let j = 0; j < line.length; j++) {
						const cell = line[j]!;

						if (startPosition.x === j && startPosition.y === i) {
							process.stdout.write(dirReverseMap[dir]);
							continue;
						}
						process.stdout.write(cell);
					}
					console.log();
				}
			}

			if (dir === "up") {
				if (map[startPosition.y - 1]![startPosition.x] === "#") {
					dir = rightRotationMap[dir]!;
					continue;
				}
				startPosition.y--;
			}

			if (dir === "down") {
				if (map[startPosition.y + 1]![startPosition.x] === "#") {
					dir = rightRotationMap[dir]!;
					continue;
				}
				startPosition.y++;
			}

			if (dir === "left") {
				if (map[startPosition.y]![startPosition.x - 1] === "#") {
					dir = rightRotationMap[dir]!;
					continue;
				}
				startPosition.x--;
			}

			if (dir === "right") {
				if (map[startPosition.y]![startPosition.x + 1] === "#") {
					dir = rightRotationMap[dir]!;
					continue;
				}
				startPosition.x++;
			}

			uniqueSteps.add(`${startPosition.x},${startPosition.y}`);
			map[startPosition.y]![startPosition.x] = "x";
		} catch (e) {
			// console.error(e);
			done = true;
		}

		if (isExample) {
			await new Promise((resolve) => setTimeout(resolve, 150));
		}
	}

	return uniqueSteps.size - 1;
}
