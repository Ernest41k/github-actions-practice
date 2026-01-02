/**
 * Simple calculator module for GitHub Actions practice
 */

function add(a, b) {
  return a + b;
}

function subtract(a, b) {
  return a - b;
}

function multiply(a, b) {
  return a * b;
}

function divide(a, b) {
  if (b === 0) {
    throw new Error('Cannot divide by zero');
  }
  return a / b;
}

function isPrime(num) {
  if (num <= 1) return false;
  if (num <= 3) return true;
  if (num % 2 === 0 || num % 3 === 0) return false;

  for (let i = 5; i * i <= num; i += 6) {
    if (num % i === 0 || num % (i + 2) === 0) return false;
  }
  return true;
}

module.exports = {
  add,
  subtract,
  multiply,
  divide,
  isPrime
};

// Run if called directly
if (require.main === module) {
  console.log('Calculator App - GitHub Actions Practice');
  console.log('5 + 3 =', add(5, 3));
  console.log('10 - 4 =', subtract(10, 4));
  console.log('7 * 6 =', multiply(7, 6));
  console.log('20 / 4 =', divide(20, 4));
  console.log('Is 17 prime?', isPrime(17));
}
