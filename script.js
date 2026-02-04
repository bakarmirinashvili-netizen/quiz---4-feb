// davaleba 1
function SumNumbers(n) {
  let sum = 0;

  while (n > 0) {
    sum += n % 10;
    n = Math.floor(n / 10);
  }

  return sum;
}

console.log(SumNumbers(1234));

//davaleba 2

function squareArray(arr) {
  let result = [];

  for (let i = 0; i < arr.length; i++) {
    result.push(arr[i] * arr[i]);
  }

  return result;
}

console.log(squareArray([125, 10, 5, 25]));

//davaleba 3
function diff(arr) {
  let max = arr[0];
  let min = arr[0];

  for (let i = 1; i < arr.length; i++) {
    if (arr[i] > max) {
      max = arr[i];
    }
    if (arr[i] < min) {
      min = arr[i];
    }
  }

  return max - min;
}

console.log(diff([3, 7, 2, 9, 1])); // 8

//davaleba 4

function isSorted(arr) {
  for (let i = 0; i < arr.length - 1; i++) {
    if (arr[i] > arr[i + 1]) {
      return false;
    }
  }

  return true;
}

console.log(isSorted([1, 410, 48, 7]));

//davaleba 5

function fizzBuzz(n) {
  let result = [];

  for (let i = 1; i <= n; i++) {
    if (i % 3 === 0 && i % 5 === 0) {
      result.push("FizzBuzz");
    } else if (i % 3 === 0) {
      result.push("Fizz");
    } else if (i % 5 === 0) {
      result.push("Buzz");
    } else {
      result.push(i);
    }
  }

  return result;
}

console.log(fizzBuzz(15));

//davaleba 6

function countUpper(n) {
  let counter = 0;

  for (let i = 0; i < n.length; i++) {
    let char = n[i];

    if (char === char.toUpperCase()) {
      counter++;
    }
  }

  return counter;
}

console.log(countUpper("Hello World"));

//davaleba 7
function getInitials(name) {
  let words = name.split(" ");
  let initials = "";

  for (let i = 0; i < words.length; i++) {
    let word = words[i];

    if (word.length > 0) {
      initials += word[0].toUpperCase();
    }
  }

  return initials;
}

console.log(getInitials("John Doe Smith"));

//davaleba 8
function LongestWord(sentence) {
  let words = sentence.split(" ");

  let longest = "";

  for (let i = 0; i < words.length; i++) {
    if (words[i].length > longest.length) {
      longest = words[i];
    }
  }

  return longest;
}

console.log(LongestWord("The quick brown fox"));

//davaleba 9
function countWords(text) {
  let words = text.split(" ");
  let counts = {};

  for (let i = 0; i < words.length; i++) {
    let word = words[i];

    if (counts[word]) {
      counts[word] += 1;
    } else {
      counts[word] = 1;
    }
  }

  return counts;
}

console.log(countWords("cat dog cat"));

//davaleba 10

function shekveca(str, n) {
  if (str.length > n) {
    return str.slice(0, n) + "...";
  } else {
    return str;
  }
}

console.log(shekveca("hello world", 5));

//დავალება 11

function maxProfit(prices) {
  let minPrice = prices[0];
  let maxProfit = 0;

  for (let i = 1; i < prices.length; i++) {
    if (prices[i] < minPrice) {
      minPrice = prices[i];
    } else if (prices[i] - minPrice > maxProfit) {
      maxProfit = prices[i] - minPrice;
    }
  }

  return maxProfit;
}

console.log(maxProfit([7, 1, 5, 3, 6, 4]));
