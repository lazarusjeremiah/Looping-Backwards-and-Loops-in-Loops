const jerry = [
  'Jerry',
  'Lazarus',
  2025 - 2005,
  'programmer',
  ['Michael','Peter','Steven']
];

//looping backward
for (let i = jerry.length - 1; i >= 0; i--) {
  console.log(i, jerry[i]);
}


/* looping inside a loop */
for (let exercise = 1; exercise < 4; exercise++) {
  console.log(`--------- Starting exercise ${exercise}`);

  for (let rep = 1; rep < 6; rep++) {
    console.log(`Exercise ${exercise} Lifting weight repetition ${rep} 💪`);
  }
}