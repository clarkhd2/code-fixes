// Name: Hunter Clark
// Program #4: Broken Code Debugger
// I fixed the original program without rewriting it from scratch.
// Each fix is explained with a short comment as required.

const readlineSync = require('readline-sync');

// Fixed: used parseInt so the input values are numbers instead of strings.
let start = parseInt(readlineSync.question('Enter start number: '));
// Fixed: used parseInt so the input values are numbers instead of strings.
let end = parseInt(readlineSync.question('Enter end number: '));

let count = 0;
for (let i = start; i <= end; i++) {
  // Fixed: changed i / 2 == 0 to i % 2 === 0 to correctly test for even numbers.
  if (i % 2 === 0) {
    // Fixed: changed =+ to += so the count increases correctly.
    count += 1;
  }
}

console.log('Even numbers between ' + start + ' and ' + end + ': ' + count);
