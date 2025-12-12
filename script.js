//STRING MANIPULATION FUNCTION

// Reverse a String
function reverseString(str) {
  return str.split("").reverse().join("");
}

// Count Characters
function countCharacters(str) {
  return str.length;
}

// Capitalize Words
function capitalizeWords(sentence) {
  return sentence
    .split(" ")
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ");
}

//ARRAY FUNCTION

// Find Maximum in an array
function findMax(arr) {
  return Math.max(...arr);
}

// Find Minimum in an array
function findMin(arr) {
  return Math.min(...arr);
}

// Sum of all elements in an array
function sumArray(arr) {
  let sum = 0;
  for (let num of arr) {
    sum += num;
  }
  return sum;
}

// Filter Array based on a condition
function filterArray(arr, conditionFunction) {
  return arr.filter(conditionFunction);
}

//MATHEMATICAL FUNCTIONS

// Factorial (5! = 5 * 4 * 3 * 2 * 1)
function factorial(n) {
  if (n < 0) return "No factorial for negative numbers";
  let result = 1;

  for (let i = 1; i <= n; i++) {
    result *= i;
  }
  return result;
}

// Prime Number Check
function isPrime(num) {
  if (num <= 1) return false;

  for (let i = 2; i <= Math.sqrt(num); i++) {
    if (num % i === 0) return false;
  }
  return true;
}

// Fibonacci Sequence
function fibonacci(n) {
  const results = [0, 1];

  for (let i = 2; i < n; i++) {
    results.push(results[i - 1] + results[i - 2]);
  }

  return results.slice(0, n);
}
