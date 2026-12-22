// Лабораторна №10, варіант 1

// Повертає ціле число з проміжку або null, якщо натиснуто "Скасувати"
function askInteger(message, min, max) {
  while (true) {
    const input = prompt(message);
    if (input === null) return null;
    const value = Number(input);
    if (Number.isInteger(value) && value >= min && value <= max) return value;
    alert(`Введіть ціле число від ${min} до ${max}`);
  }
}

// Завдання 1: ромб із цифр
function diamond() {
  const n = askInteger("Розмір ромба (1-9):", 1, 9);
  if (n === null) return;
  let result = "";
  for (let i = 1 - n; i < n; i++) {
    const k = n - Math.abs(i);
    let row = " ".repeat(n - k);
    for (let j = 1; j <= k; j++) row += j;
    for (let j = k - 1; j >= 1; j--) row += j;
    result += row + "\n";
  }
  console.log(result);
}

// Завдання 2: S = 1 + 1/2 + ... + 1/n
function series() {
  const n = askInteger("Кількість членів ряду (1-1000):", 1, 1000);
  if (n === null) return;
  const terms = [];
  let sum = 0;
  for (let i = 1; i <= n; i++) {
    terms.push(i === 1 ? "1" : `1/${i}`);
    sum += 1 / i;
  }
  console.log(`S = ${terms.join(" + ")} = ${sum.toFixed(4)}`);
}

// Завдання 3: вгадай число
function guessGame() {
  const secret = Math.floor(Math.random() * 20) + 1;
  let guess;
  do {
    guess = askInteger("Вгадайте число від 1 до 20:", 1, 20);
    if (guess === null) return;
    if (guess < secret) alert("Більше");
    else if (guess > secret) alert("Менше");
  } while (guess !== secret);
  alert("Ви вгадали!");
}

diamond();
series();
guessGame();
