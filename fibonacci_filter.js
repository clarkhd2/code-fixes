// Name: Hunter Clark
// Program #2: Fibonacci Filter
// This program generates the first n Fibonacci numbers
// and prints only the odd values from that sequence.

const readlineSync = require('readline-sync');

let n = parseInt(readlineSync.question('Enter how many Fibonacci numbers to generate: '));

// Basic input validation so the user enters a number greater than 0.
while (isNaN(n) || n <= 0) {
  n = parseInt(readlineSync.question('Invalid input. Enter a number greater than 0: '));
}

let fibonacci = [];

for (let i = 0; i < n; i++) {
  if (i === 0) {
    fibonacci.push(0);
  } else if (i === 1) {
    fibonacci.push(1);
  } else {
    fibonacci.push(fibonacci[i - 1] + fibonacci[i - 2]);
  }
}

let oddFibonacci = fibonacci.filter(function (num) {
  return num % 2 !== 0;
});

console.log('Full sequence: [' + fibonacci.join(', ') + ']');
console.log('Odd Fibonacci numbers: [' + oddFibonacci.join(', ') + ']');
