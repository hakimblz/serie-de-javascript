
class Animal {
  constructor(name) {
    this.name = name;
  }

  makeSound() {
    console.log(`${this.name} fait un son.`);
  }

  info() {
    console.log(`Nom: ${this.name}`);
  }
}


class Dog extends Animal {
  constructor(name, race) {
    super(name);         
    this.race = race;  
  }

  makeSound() {
    console.log(`${this.name} aboie: "Woof!"`);
  }

  fetch(item) {                    
    console.log(`${this.name} rapporte ${item}.`);
  }

  info() {
    super.info();
    console.log(`Race: ${this.race}`);
  }
}


class Cat extends Animal {
  constructor(name, color) {
    super(name);
    this.color = color;
  }

  makeSound() {
    console.log(`${this.name} miaule: "Meow!"`);
  }

  scratch() {                      
    console.log(`${this.name} gratte le canapé !`);
  }

  info() {
    super.info();
    console.log(`Couleur: ${this.color}`);
  }
}


const dog1 = new Dog("enzo", "Berger Allemand");
const cat1 = new Cat("diva", "Gris");

dog1.info();

dog1.makeSound();   
dog1.fetch("balle"); 

cat1.info();

cat1.makeSound();  
cat1.scratch();     
