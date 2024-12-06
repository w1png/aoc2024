import { readInput } from "../read";

type Direction = "up" | "down" | "left" | "right";

const dirMap: Record<string, Direction> = {
	"^": "up",
	">": "right",
	"<": "left",
	v: "down",
};

const rightRotationMap: Record<Direction, Direction> = {
	up: "right",
	right: "down",
	down: "left",
	left: "up",
};

const deltaMap: Record<Direction, { x: number; y: number }> = {
	left: {
		x: -1,
		y: 0,
	},
	right: {
		x: 1,
		y: 0,
	},
	up: {
		x: 0,
		y: -1,
	},
	down: {
		x: 0,
		y: 1,
	},
};

function parseMap() {
	const input = readInput();
	const map: string[][] = [];

	let position: {
		x: number;
		y: number;
		dir: Direction;
	} = {
		x: 0,
		y: 0,
		dir: "right",
	};

	for (let i = 0; i < input.split("\n").length; i++) {
		const line = input.split("\n")[i]!;
		const cells = line.split("");
		map.push([]);
		for (let j = 0; j < cells.length; j++) {
			const cell = cells[j]!;

			if (dirMap[cell]) {
				position = {
					x: j,
					y: i,
					dir: dirMap[cell],
				};

				map[map.length - 1]!.push(".");
				continue;
			}

			map[map.length - 1]!.push(cell);
		}
	}

	return {
		map,
		position,
	};
}

// example is wrong but solution works smh
async function part1() {
	let { map, position } = parseMap();
	let uniqueSteps: Set<string> = new Set();

	let done = false;
	while (!done) {
		const { x: deltaX, y: deltaY } = deltaMap[position.dir];

		let i = 0;
		while (true) {
			const newY = position.y + deltaY * i;
			const newX = position.x + deltaX * i;

			done =
				newX < 0 || newX >= map[0]!.length || newY < 0 || newY >= map.length;

			if (
				done ||
				map[position.y + deltaY * (i + 1)]?.[position.x + deltaX * (i + 1)] ===
					"#"
			) {
				break;
			}

			uniqueSteps.add(`${newX}-${newY}`);
			i++;
		}

		position = {
			x: position.x + deltaX * i,
			y: position.y + deltaY * i,
			dir: rightRotationMap[position.dir],
		};
	}

	return uniqueSteps.size;
}

function part2() {
	return;
	let { map, position } = parseMap();
	// console.log("startposition", position);

	let done = false;

	let uniqueSteps: Set<string> = new Set();
	while (!done) {
		const { x: deltaX, y: deltaY } = deltaMap[position.dir];

		let i = 0;
		while (true) {
			const newY = position.y + deltaY * i;
			const newX = position.x + deltaX * i;

			done =
				newX < 0 || newX >= map[0]!.length || newY < 0 || newY >= map.length;

			if (
				done ||
				map[position.y + deltaY * (i + 1)]?.[position.x + deltaX * (i + 1)] ===
					"#"
			) {
				break;
			}

			uniqueSteps.add(`${newX}-${newY}`);
			i++;
		}

		console.log(`Moved X:${i * deltaX} Y:${i * deltaY} steps`);

		position = {
			x: position.x + deltaX * i,
			y: position.y + deltaY * i,
			dir: rightRotationMap[position.dir],
		};
		console.log(position);

		for (let i = 0; i < map.length; i++) {
			for (let j = 0; j < map[i]!.length; j++) {
				if (uniqueSteps.has(`${j}-${i}`)) {
					process.stdout.write("x");
					continue;
				}

				process.stdout.write(map[i]![j]!);
			}
			console.log();
		}

		console.log();
	}

	return uniqueSteps.size;
}

async function main() {
	console.time("Part1");
	console.log(await part1());
	console.timeEnd("Part1");

	console.time("Part2");
	console.log(part2());
	console.timeEnd("Part2");
}

main();
