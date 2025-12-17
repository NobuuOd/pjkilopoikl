// for (let n = 1; n <= 20; n++) {
//     if (n % 2 == 0) {
//         console.log(n);
//     }
// }

// let sum = 0;
// for (let num = 1; num <= 15; num++) {
//   sum += num;
//   console.log(sum);
// }

// let massive = [2, 9, 15, 6, 0, 11];
// sum = 0;
// console.log(massive);

// for (let i = 0; i < massive.length; i++) {
//   sum += massive[i];
// }
// console.log(sum);

// let average = sum / massive.length;

// console.log(average);

let massive = [6, -1, 10, 12, 8, -4, 3];
let min = massive[0];

console.log(massive);

for (let i = 0; i < massive.length; i++) {
  if (massive[i] < min) {
    min = massive[i];
  }
}
console.log(min);
