// Abstraction in OOPs
// Hiding internal details and showing only essential features of an object
// Example: Car - We know how to drive a car but we don't know the internal details of how it works
// We can use the car without knowing the internal details

class Car {
  startEngine() {
    console.log("Engine started");
  }
  drive() {
    this.startEngine(); // internal detail hidden
    console.log("car is driving");
  }
}
let car = new Car(); 
car.drive(); // we can drive the car without knowing the internal deitailsails 

// Encapsulation in OOPs
// Wrapping data and methods into a single unit

// Encapsulation in OOPs
// Wrapping data and methods into a single unit

class Cars {
  constructor(make, model, year) {
    this.make = make; // public property
    this.model = model;
    this.year = year;

    let speed = 0; // private variable using closure

    this.getSpeed = function() {
      return speed;
    };

    this.accelerate = function(amount) {
      speed += amount;
      console.log(`Current speed is ${this.getSpeed()} mph.`);
    };
  }
}

let myCars = new Cars("Toyota", "Camry", 2020); // ✅ Corrected class name
myCars.accelerate(50); // Current speed is 50 mph
console.log(myCars.speed); // undefined (cannot access private variable)
console.log(myCars.getSpeed()); // 50


// Inheritance in OOPs
// Mechanism by which one class can inherit properties and methods from another class

class Animal {
  constructor(name) {
    this.name = name;
  }
  speak() {
    console.log(`${this.name} makes a sound`);
  }
}

class Dog extends Animal {
  constructor(name, breed) {
    super(name); // call the parent class constructor
    this.breed = breed;
  }
speak() {
  console.log(`${this.name} barks`); // overriding the parent class method
}
}

let dog = new Dog("Buddy",  "Golden Retriever");
dog.speak(); // Buddy barks.

// Polymorphism in OOPs
// Ability of a function or method to behave differently based on the object that it is acting upon

class CoffeeMachine {
  #grindBeans() {
    console.log('Grinding coffee beans...');
  }
  #heatWater() {
    console.log('Heating water...');
  }
  #brewCoffee() {
    console.log('Brewing coffee...');
  }
  
  makeCoffee() {
    this.#grindBeans();
    this.#heatWater();
    this.#brewCoffee();
    console.log('Coffee is ready!');
  }
}

const myCoffeeMaker = new CoffeeMachine();
myCoffeeMaker.makeCoffee();
// The user only sees makeCoffee(), not the internal steps.
// The '#' symbol denotes private fields in modern JS, enforcing abstraction.