// ### Task-3
// Write a function called make_avg() which will take an array of integers and the size of that array and return the average of those values.

function make_avg() {
  let size = arr.length;
  let sum = 0;
  for (let num of arr) {
    sum = sum + num;
  }
  let avg = sum / size;
  return avg;
}

let arr = [5, 7, 14, 18];
let average = make_avg(arr);
console.log(average);
