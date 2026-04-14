// Name: Hunter Clark
// Program #3: Letter Frequency & First Repeat
// This program counts how many times each letter appears
// and identifies the first repeated letter, ignoring case.

const readlineSync = require('readline-sync');

let input = readlineSync.question('Enter a string: ');
let lowerInput = input.toLowerCase();

let frequencies = {};
let order = [];
let firstRepeatedLetter = null;
let seenLetters = new Set();

for (let i = 0; i < lowerInput.length; i++) {
  let char = lowerInput[i];

  // Only process letters a-z.
  if (char >= 'a' && char <= 'z') {
    if (!frequencies[char]) {
      frequencies[char] = 0;
      order.push(char);
    }

    frequencies[char]++;

    // Record the first letter that repeats while scanning left to right.
    if (seenLetters.has(char) && firstRepeatedLetter === null) {
      firstRepeatedLetter = char;
    }

    seenLetters.add(char);
  }
}

console.log('Letter frequencies:');

for (let i = 0; i < order.length; i++) {
  let letter = order[i];
  console.log(letter + ': ' + frequencies[letter]);
}

if (firstRepeatedLetter !== null) {
  console.log('First repeated letter: ' + firstRepeatedLetter);
} else {
  console.log('First repeated letter: None');
}
