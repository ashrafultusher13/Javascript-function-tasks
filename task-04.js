// ### Task-4
// Write a function called count_zero() which will take a binary string (Binary string is a string which is consist of only 0 and 1) as parameter and count how many 0’s are there in that string.

function count_zero(binaryStr) {
  let count = 0;
  for (let binary of binaryStr) {
    if (binary === "0") {
      count++;
    }
  }
  return count;
}

let binaryStr = "00100101";
let result = count_zero(binaryStr);
console.log(result);
