
function Car(brand, model, year) {
  this.brand = brand;
  this.model = model;
  this.year  = year;
}

Car.prototype.displayInfo = function () {
  console.log(`Автомобіль: ${this.brand} ${this.model}, рік випуску: ${this.year}`);
};

Car.prototype.drive = function () {
  console.log(`${this.brand} ${this.model} — рух розпочато!`);
};
