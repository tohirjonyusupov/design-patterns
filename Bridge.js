class Weapon {}
class Player {
  weapon;
  constructor(weapon) {
    this.weapon = weapon;
  }
}
class AK47 extends Weapon {
  shoot() {
    console.log("Bang! Bang!");
  }
}
class M16 extends Weapon {
  shoot() {
    console.log("Pow! Pow!");
  }
}
class CS extends Player {
  attack() {
    this.weapon.shoot();
  }
}
class Terror extends Player {
  attack() {
    this.weapon.shoot();
  }
}
const ak47 = new AK47();
const m16 = new M16();
const cs = new CS(ak47);
const terror = new Terror(m16);
class USD {}
class Euro {}
class Paypal {}
class MasterCard {}
class PaypalUsd {}
class PaypalEuro {}
class MastercardUsd {}
class MastercardEuro {}
class Engines {}
class Vehicle {
  engines;
  constructor(engines) {
    this.engines = engines;
  }
}
class Electric extends Engines {
  run() {
    return "eletric";
  }
}
class Car extends Vehicle {
  drive() {
    console.log(`Car is running with ${this.engines.run()}`);
  }
}
const eletric = new Electric();
const bmw = new Car(eletric);
bmw.drive();
