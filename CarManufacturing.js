   
   
   class Engine {
       constructor(horsepower, type, torque) {
           this.horsepower = horsepower;
           this.type = type;
           this.torque = torque;
       }
       start(){
           console.log(` ${this.type} engine with ${this.horsepower} horsepower and ${this.torque} Nm of torque is starting....`);
       }
       

   }
   class Wheels {
       constructor(size, type) {
           this.size = size;
           this.type = type;
       }
         rotate() {

              console.log(`this car with 4 wheels ${this.size} inch ${this.type} wheels are rotating.`);
         }
   }
    class Body {
         constructor(color, type) {
              this.color = color;
              
         }
         show() {

               console.log(`The car body is ${this.color} .`);
  }

    }
    class Car {

    constructor(engine,wheels,body){
        this.engine = engine;
        this.wheels = wheels;
        this.body = body;
    }
    
     drive(){
        this.engine.start();
        this.wheels.rotate();
        this.body.show();
     }

   }
    const myEngine = new Engine(625,"V8 biturbo de 4.4 litres",750);
    const myWheels = new Wheels(20,"Light alloy wheels");
    const myBody = new Body("black");

    const myCar = new Car(myEngine, myWheels, myBody);

    myCar.drive();
   