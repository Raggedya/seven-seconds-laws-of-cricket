# Seven Seconds: Laws of Cricket

A mobile-first Quick Quiz game based on the Laws of Cricket. Players have seven seconds to answer each question before the bell, then may reveal the accepted answer.

## Play

https://raggedya.github.io/seven-seconds-laws-of-cricket/

## Edition mode

This is a **Quick Quiz-only** edition. It opens directly into gameplay and has no game-selection or Mixed Game screen.

## Content

- `quiz-questions.csv` contains original questions, accepted answers and MCC Law references.
- `theme.json` defines the title, Quick Quiz mode, background and sharing copy.
- `assets/background.png` contains Aggits and the title “Laws of Cricket”.

The questions are designed for entertainment and learning. The current official MCC Laws and applicable competition playing conditions remain authoritative.

## Validation

Run:

```text
node scripts/validate-edition.mjs
node scripts/test-game.mjs
```

These checks validate the CSV structure, required answers, duplicate questions, seven-second configuration and no-repeat deck behaviour.
