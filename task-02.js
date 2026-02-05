// ### Task-2
// Take a number if the number is odd multiply it by 2 and return the result. If the number is even divide it by two and return the result.

function randomTask(num) {
  if (num % 2 !== 0) {
    num = num * 2;
    return num;
  } else {
    num = num / 2;
    return num;
  }
}

let result = randomTask(30);
console.log(result);
