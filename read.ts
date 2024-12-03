import fs from "fs";

export function readInput(part2?: boolean) {
	return fs.readFileSync(
		process.argv.includes("--example")
			? `input-example${part2 ? "2" : ""}.txt`
			: "input.txt",
		"utf8",
	);
}
