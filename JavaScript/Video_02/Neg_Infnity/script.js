// Negative Infinity

// Negative Infinity (\(-\infty\)) is a value that represents something smaller than every finite number. It is not an ordinary number; it describes an unbounded direction toward smaller values.

console.log(-Infinity);       // -Infinity
console.log(-Infinity < -1000); // true
console.log(-Infinity < 0);    // true
console.log(-Infinity - 10);   // -Infinity


// How we get a negative infinity value.

console.log(-1 / 0);  // -Infinity

console.log(-Infinity < Infinity); // true
console.log(-Infinity === Infinity); // false

let numbers = [10, 25, 7, 40, 15];
let max = -Infinity;

for (let num of numbers) {
    if (num > max) {
        max = num;
    }
}

console.log(max); // 40
