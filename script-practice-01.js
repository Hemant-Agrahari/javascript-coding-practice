//print 1 to n number
function printOneToN(n) {
  for (let i = 1; i <= n; i++) {
    console.log(i);
  }
}
// printOneToN(100)

function tenToOne(n) {
  for (let i = n; i >= 1; i--) {
    console.log(i);
  }
}
// tenToOne()

function printEventNumber(n) {
  for (let i = 1; i <= n; i++) {
    if (i % 2 === 0) {
      console.log(i);
    }
  }
}
// printEventNumber(10)

function sumOfNumber(n) {
  let sum = 0;
  for (let i = 1; i <= n; i++) {
    sum += i;
  }
  console.log(sum);
  return sum;
}

// console.log(sumOfNumber(10))
// sumOfNumber(10);

//find largest no in an array
function findLargestNumberInArray(arr) {
  let maxNumber = arr[0];
  for (let n of arr) {
    if (n > maxNumber) {
      maxNumber = n;
    }
  }
  return maxNumber;
}

// console.log(findLargestNumberInArray([10,20,30,40]))

//find smallest number
function findSmallestNumber(arr) {
  let minNumber = arr[0];
  for (let num of arr) {
    if (num < minNumber) {
      minNumber = num;
    }
  }
  return minNumber;
}

// console.log(findSmallestNumber([40,12,10,23,40]))

//find n largest number of an array
function findNlargestNumber(arr, n) {
  const sortArr = arr.sort((a, b) => b - a);
  return sortArr[n - 1];
}

// console.log(findNlargestNumber([12,13,9,8,17],2))

//reverse a string
function reverseAString(str) {
  for (let i = str.length - 1; i >= 0; i--) {
    console.log(str[i]);
  }
}

// reverseAString('hemant')

//count vowel in a string
function countVowel(str){
  let count = 0;
  let vowel = 'aeiou';
  for(let char of str){
    if(vowel.includes(char)){
      count++

    }
  }
  return count;
}

// console.log(countVowel('hemant'))


function checkIsNumberEvenOrOdd(num){
return num % 2 === 0 ? "even" : "odd"
}
// console.log(checkIsNumberEvenOrOdd(2))

function printEvenNumberBetweenFifty(num){
for(let i = 1;i<=num;i++){
  if(i%2 === 0){
    console.log(i)
  }
}
}

console.log(printEvenNumberBetweenFifty(50))


//check palindrone string
function isPalindrome(str) {
  let reversed = str.split("").reverse().join("");
  return str === reversed;
}
// console.log(isPalindrome("madam")); 
// true


function countFrequency(arr, target) {
  let count = 0;

  for (let num of arr) {
    if (num === target) count++;
  }
  return count;
}

// console.log(countFrequency([1,2,3,2,2,5], 2)); 
// 3
