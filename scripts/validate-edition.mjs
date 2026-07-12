import { readFile, access } from "node:fs/promises";
import path from "node:path";
import { pathToFileURL } from "node:url";

await import(pathToFileURL(path.join(process.cwd(), "game-engine.js")));
const { parseCSV, rowsToObjects } = globalThis.SevenSecondsEngine;
const root = process.cwd();
const errors = [];
const theme = JSON.parse(await readFile(path.join(root, "theme.json"), "utf8"));
const required = ["id", "title", "theme", "gameMode", "description", "audience", "locale", "quizFile", "backgroundImage", "backgroundTitle", "brandCharacter", "accentColor", "timerSeconds", "shareText"];

for (const field of required) {
  if (theme[field] === undefined || theme[field] === "") errors.push(`theme.json is missing ${field}.`);
}
if (theme.gameMode !== "quiz") errors.push("gameMode must be quiz for this edition.");
for (const asset of [theme.quizFile, theme.backgroundImage, "assets/go.mp3", "assets/ding.mp3"]) {
  try { await access(path.join(root, asset)); }
  catch { errors.push(`Missing required file: ${asset}`); }
}

let quizRows = [];
try {
  const text = await readFile(path.join(root, theme.quizFile), "utf8");
  const [header = []] = parseCSV(text);
  if (header.map((value) => value.toLowerCase()).join("|") !== "question|answer|reference") {
    errors.push(`${theme.quizFile} must use columns: question, answer, reference.`);
  }
  quizRows = rowsToObjects(text);
} catch (error) {
  errors.push(`${theme.quizFile} could not be parsed: ${error.message}`);
}

if (!quizRows.length) errors.push("The Quick Quiz library is empty.");
const incomplete = quizRows.filter((row) => !(row.question || "").trim() || !(row.answer || "").trim());
if (incomplete.length) errors.push(`${incomplete.length} quiz row(s) are missing a question or answer.`);
const normalized = quizRows.map((row) => row.question.toLocaleLowerCase("en").replace(/[^a-z0-9]+/g, " ").trim());
const duplicates = normalized.filter((value, index) => normalized.indexOf(value) !== index);
if (duplicates.length) errors.push(`Quick Quiz library contains ${new Set(duplicates).size} duplicate item(s).`);
if (Number(theme.timerSeconds) !== 7) errors.push("timerSeconds must be exactly 7.");
if (theme.backgroundTitle !== "Seven Seconds - Laws of Cricket") errors.push("Background title must identify Laws of Cricket.");

if (errors.length) {
  console.error("Edition validation failed:\n- " + errors.join("\n- "));
  process.exit(1);
}
console.log(`Edition valid: ${theme.title} (${quizRows.length} quiz questions).`);
