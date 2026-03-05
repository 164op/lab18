class Student {
  constructor(name, age, grade) {
    this.name  = name;
    this.age   = age;
    this.grade = grade;
  }

  study() {
    console.log(`Студент: ${this.name}, вік: ${this.age} років, оцінка: ${this.grade}.`);
  }
}
