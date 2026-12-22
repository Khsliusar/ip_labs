// Лабораторна №11, варіант 1

// 1. Іменована функція
function calculateSum(n) {
  let sum = 0;
  for (let i = 1; i <= n; i++) sum += i;
  return sum;
}
console.log(calculateSum(5)); // 15

// 2. Функціональний вираз
const multiply = function (a, b) {
  return a * b;
};
console.log(multiply(3, 4)); // 12

// 3. Стрілкова функція
const power = (a, b) => a ** b;
console.log(power(2, 10)); // 1024

// 4. Рекурсія
function harmonicSeries(n) {
  if (n <= 0) return 0;
  return 1 / n + harmonicSeries(n - 1);
}
console.log(harmonicSeries(5).toFixed(4)); // 2.2833

// 5. Замикання
function createMultiplier(multiplier) {
  return (number) => number * multiplier;
}
const double = createMultiplier(2);
console.log(double(7)); // 14

// 6. Колбек і Set
function processSet(set, callback) {
  set.forEach(element => {
    callback(element);
  });
}
processSet(new Set([1, 2, 3, 2]), x => console.log(x * x)); // 1, 4, 9
