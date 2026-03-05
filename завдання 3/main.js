const circle    = new Circle("жовтий", 3);
const rectangle = new Rectangle("рожевий", 5, 6);

console.log("Коло. Колір: " + circle.color + ", площа: " + circle.area() + ", периметр: " + circle.perim());
console.log("Прямокутник. Колір: " + rectangle.color + ", площа: " + rectangle.area() + ", периметр: " + rectangle.perim());