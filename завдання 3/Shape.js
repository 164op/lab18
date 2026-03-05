class Shape {
  constructor(color) {
    this.color = color;
  }
}

class Circle extends Shape {
  constructor(color, radius) {
    super(color);
    this.radius = radius;
  }

  area() {return (Math.PI * this.radius ** 2).toFixed(2);}
  perim() {return (2 * Math.PI * this.radius).toFixed(2);}

}

class Rectangle extends Shape {
  constructor(color, width, height) {
    super(color);
    this.width  = width;
    this.height = height;
  }
  area() {return this.width * this.height;}

  perim() {return 2 * (this.width + this.height);}
  
}