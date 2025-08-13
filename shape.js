
class Shape {
  calculateArea() {
    throw new Error("Cette méthode doit être implémentée dans la sous-classe.");
  }

  calculatePerimeter() {
    throw new Error("Cette méthode doit être implémentée dans la sous-classe.");
  }
}


class Circle extends Shape {
  constructor(radius) {
    super();
    this.radius = radius;
  }

  calculateArea() {
    return Math.PI * this.radius * this.radius;
  }

  calculatePerimeter() {
    return 2 * Math.PI * this.radius;
  }
}


class Rectangle extends Shape {
  constructor(width, height) {
    super();
    this.width = width;
    this.height = height;
  }

  calculateArea() {
    return this.width * this.height;
  }

  calculatePerimeter() {
    return 2 * (this.width + this.height);
  }
}


const circle = new Circle(5);
console.log("Cercle - Aire :", circle.calculateArea());
console.log("Cercle - Périmètre :", circle.calculatePerimeter());

const rectangle = new Rectangle(4, 6);
console.log("Rectangle - Aire :", rectangle.calculateArea());
console.log("Rectangle - Périmètre :", rectangle.calculatePerimeter());
