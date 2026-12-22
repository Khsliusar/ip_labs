// Спільні методи для всіх об'єктів
const base = {
  addUnique(list, item) {
    if (!list.includes(item)) list.push(item);
  },
  getInfo() {
    return this.name || this.title;
  }
};

function Course(title) {
  this.title = title;
  this.students = [];
}

function Teacher(name) {
  this.name = name;
  this.courses = [];
}

function Student(name) {
  this.name = name;
  this.courses = [];
}

// Прототипне наслідування від base
Course.prototype = Object.create(base);
Course.prototype.constructor = Course;
Teacher.prototype = Object.create(base);
Teacher.prototype.constructor = Teacher;
Student.prototype = Object.create(base);
Student.prototype.constructor = Student;

Course.prototype.addStudent = function (student) {
  this.addUnique(this.students, student);
  this.addUnique(student.courses, this);
};

Teacher.prototype.addCourse = function (course) {
  this.addUnique(this.courses, course);
};

Student.prototype.viewCourses = function () {
  const titles = this.courses.map(course => course.title).join(", ");
  console.log(`Курси студента ${this.name}: ${titles || "немає"}`);
};

// Тестові об'єкти
const js = new Course("JavaScript");
const html = new Course("HTML та CSS");
const teacher = new Teacher("Іван Петренко");
const olena = new Student("Олена");
const andrii = new Student("Андрій");

teacher.addCourse(js);
teacher.addCourse(html);

js.addStudent(olena);
js.addStudent(andrii);
html.addStudent(olena);
js.addStudent(olena); // повторно не додається

console.log(`Викладач: ${teacher.getInfo()}`);
console.log(`Його курси: ${teacher.courses.map(c => c.getInfo()).join(", ")}`);
console.log(`Студенти курсу ${js.title}: ${js.students.map(s => s.getInfo()).join(", ")}`);
olena.viewCourses();
andrii.viewCourses();
console.log(Object.getPrototypeOf(Course.prototype) === base); // true
