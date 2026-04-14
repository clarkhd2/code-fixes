// Name: Hunter Clark
// Program #1: Detect Prime Gaps
// This program finds all prime numbers up to n,
// then reports the largest gap and average gap between consecutive primes.

const readlineSync = require('readline-sync');

let n = parseInt(readlineSync.question('Enter a positive number (n <= 1000): '));

// Basic input validation to keep n within the assignment rules.
while (isNaN(n) || n <= 0 || n > 1000) {
  n = parseInt(readlineSync.question('Invalid input. Enter a positive number (n <= 1000): '));
}

function isPrime(num) {
  if (num < 2) {
    return false;
  }

  for (let i = 2; i <= Math.sqrt(num); i++) {
    if (num % i === 0) {
      return false;
    }
  }

  return true;
}

let primes = [];

for (let i = 2; i <= n; i++) {
  if (isPrime(i)) {
    primes.push(i);
  }
}

console.log('Primes up to ' + n + ': [' + primes.join(', ') + ']');

if (primes.length < 2) {
  console.log('Not enough prime numbers to calculate gaps.');
} else {
  let largestGap = primes[1] - primes[0];
  let gapStart = primes[0];
  let gapEnd = primes[1];
  let totalGap = 0;

  for (let i = 0; i < primes.length - 1; i++) {
    let currentGap = primes[i + 1] - primes[i];
    totalGap += currentGap;

    // Only update when the gap is strictly larger.
    // This keeps the first gap in case of a tie.
    if (currentGap > largestGap) {
      largestGap = currentGap;
      gapStart = primes[i];
      gapEnd = primes[i + 1];
    }
  }

  let averageGap = totalGap / (primes.length - 1);

  console.log('The largest gap is ' + largestGap + ', between ' + gapStart + ' and ' + gapEnd);
  console.log('The average gap is ' + averageGap.toFixed(2));
}
