function findMax(a, b) {
  return a > b ? a : b;
}
console.log("Завдання 1 — findMax(15, 42):", findMax(15, 42));


const subtract = function(a, b) {
  return a - b;
};
console.log("Завдання 2 — subtract(25, 9):", subtract(25, 9));


const sqrt = (n) => Math.sqrt(n);
console.log("Завдання 3 — sqrt(64):", sqrt(64));

function geometricProgression(n, a, r) {
  if (n <= 0) {
    return 0;
  }
  if (n === 1) {
    return a;
  }
  return a * Math.pow(r, n - 1) + geometricProgression(n - 1, a, r);
}
console.log("Завдання 4 — geometricProgression(4, 2, 3):", geometricProgression(4, 2, 3));

function createDivider(divisor) {
  return function(number) {
    if (divisor === 0) {
      return "Помилка: ділення на нуль";
    }
    return number / divisor;
  };
}
const divideBy2 = createDivider(2);
const divideBy5 = createDivider(5);
console.log("Завдання 5 — divideBy2(20):", divideBy2(20));
console.log("Завдання 5 — divideBy5(50):", divideBy5(50));

function applyOperation(a, b, func) {
  return func(a, b);
}
const add = (x, y) => x + y;
const multiply = (x, y) => x * y;

console.log("Завдання 6 — Додавання applyOperation(6, 4, add):", applyOperation(6, 4, add));
console.log("Завдання 6 — Множення applyOperation(6, 4, multiply):", applyOperation(6, 4, multiply));

function processSet(set, callback) {
  for (const item of set) {
    callback(item);
  }
}
const uniqueNumbers = new Set([10, 20, 30, 40]);
console.log("Завдання 7* — Елементи Set, помножені на 2:");
processSet(uniqueNumbers, (num) => console.log(num * 2));