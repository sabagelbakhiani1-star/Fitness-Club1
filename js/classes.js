
export class Person {
  constructor(name) {
    this.name = name;
  }

  introduce() {
    return this.name;
  }
}


export class Trainer extends Person {
  constructor(name, specialty, experience) {
    super(name);
    this.specialty = specialty;
    this.experience = experience;
  }

  getInfo() {
    return this.name + " — " + this.specialty + ", გამოცდილება: " + this.experience + " წელი";
  }
}
