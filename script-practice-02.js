//reverse a number
function reverseANumber(num) {
  let reverse = 0;
  while (num > 0) {
    let lastDigit = num % 10; // STEP 1: take last digit
    reverse = reverse * 10 + lastDigit; // STEP 2: add to reverse
    num = Math.floor(num / 10); // STEP 3: remove last digit
  }

  return reverse;
}

// console.log(reverseANumber(12345));
// 54321

// count digit in a number
function countDigitInANumber(num) {
  let count = 0;
  while (num > 0) {
    count++;
    num = Math.floor(num / 10);
  }
  return count;
}
console.log(countDigitInANumber(1234));
