import fs from "fs";

export function readInput() {
	return fs.readFileSync(
		process.argv.includes("--example") ? "input-example.txt" : "input.txt",
		"utf8",
	);
}
