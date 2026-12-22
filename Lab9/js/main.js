// Завдання 1: hoisting
try {
  console.log(a); // undefined: var піднімається з undefined
  var a = 10;
} catch (e) { console.log(e.message); }

try {
  console.log(b); // ReferenceError: Cannot access 'b' before initialization
  let b = 20;
} catch (e) { console.log(e.message); }

try {
  console.log(c); // ReferenceError: Cannot access 'c' before initialization
  const c = 30;
} catch (e) { console.log(e.message); }

// Завдання 2: область видимості
function testScope() {
  if (true) {
    var x = 5;
    let y = 10;
    const z = 15;
  }
  console.log(x); // 5
  try { console.log(y); } catch (e) { console.log(e.message); } // y is not defined
  try { console.log(z); } catch (e) { console.log(e.message); } // z is not defined
}
testScope();

// Завдання 3: приведення типів
console.log(5 + "5");         // "55"
console.log("5" - 2);         // 3
console.log(true + false);    // 1
console.log(null + 1);        // 1
console.log(undefined + 1);   // NaN
console.log(0 == false);      // true
console.log(0 === false);     // false

// Завдання 4: const та об'єкти
const person = { name: "John", age: 30 };
person.age = 31;
person.city = "New York";
console.log(person); // { name: "John", age: 31, city: "New York" }
try {
  person = { name: "Alice", age: 25 }; // не спрацює
} catch (e) { console.log(e.message); } // Assignment to constant variable.

Object.freeze(person);
person.age = 40;         // зміна ігнорується (у strict mode буде TypeError)
console.log(person.age); // 31

// Завдання 5
function checkType(value) {
  return typeof value;
}
console.log(checkType(10));      // "number"
console.log(checkType("Hello")); // "string"
console.log(checkType(null));    // "object"
