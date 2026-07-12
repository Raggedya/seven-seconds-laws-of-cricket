import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import path from "node:path";
import { pathToFileURL } from "node:url";

await import(pathToFileURL(path.join(process.cwd(), "game-engine.js")));
const { parseCSV, rowsToObjects, NoRepeatDeck } = globalThis.SevenSecondsEngine;
const fixture = 'question,answer,reference\n"A question, with a comma?","The ""quoted"" answer, accepted","MCC Law 1"\n';
const fixtureRows = rowsToObjects(fixture);
assert.equal(fixtureRows[0].question, "A question, with a comma?");
assert.equal(fixtureRows[0].answer, 'The "quoted" answer, accepted');

const quizText = await readFile("quiz-questions.csv", "utf8");
const quiz = rowsToObjects(quizText).map((row) => ({ type: "quiz", prompt: row.question, answer: row.answer }));
for (const row of quiz) assert.ok(row.prompt.trim() && row.answer.trim());
const deck = new NoRepeatDeck(quiz, () => 0.417);
const firstCycle = Array.from({ length: quiz.length }, () => deck.next());
assert.equal(new Set(firstCycle.map((item) => item.prompt)).size, quiz.length, "A question repeated before deck exhaustion");
assert.ok(deck.next(), "Quiz deck did not refill after exhaustion");
assert.equal(parseCSV(quizText).length - 1, quiz.length);
console.log(`Quick Quiz engine tests passed (${quiz.length} questions; no repeats before exhaustion).`);
