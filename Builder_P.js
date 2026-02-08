// class Car {
//   constructor(){
//     this.engine = null
//     this.seats = null
//     this.color = null
//     this.has_gps = null
//     this.has_sunroof = null
//   }
// }

// class CarBuilder {
//   constructor(){
//     this.car = new Car()
//   }

//   set_engine(engine){
//     this.car.engine = engine
//   }

//   set_seats(seats){
//     this.car.seats = seats
//   }

//   set_color(color){
//     this.car.color = color
//   }

//   set_has_gps(has_gps){
//     this.car.has_gps = has_gps
//   }

//   set_has_sunroof(has_sunroof){
//     this.car.has_sunroof = has_sunroof
//   }

//   bulid(){
//     return this.car
//   }
// }

// const bmwBuilder = new CarBuilder()
// bmwBuilder.set_engine('m5')
// bmwBuilder.set_seats(4)
// bmwBuilder.set_color('black')
// bmwBuilder.set_has_gps(true)
// bmwBuilder.set_has_sunroof(true)

// const bmwBuild = bmwBuilder.bulid()
// console.log(bmwBuild);

// class House {
//   constructor(){
//     this.walls = null
//     this.doors = null
//     this.windows = null
//     this.roof = null
//     this.has_garage = null
//     this.has_garden = null
//   }
// }

"use strict";
// class House {
//   walls: string | null;
//   doors: number | null;
//   windows: number | null;
//   roof: string | null;
//   has_garage: boolean | null;
//   has_garden: boolean | null;
Object.defineProperty(exports, "__esModule", { value: true });
//   constructor() {
//     this.walls = null;
//     this.doors = null;
//     this.windows = null;
//     this.roof = null;
//     this.has_garage = null;
//     this.has_garden = null;
//   }
// }
// interface IBuilder {
//   set_walls(walls: string): void
//   set_doors(doors: number): void
//   set_windows(windows: number): void
//   set_roof(roof: string): void
//   set_has_garage(has_garage: boolean): void
//   has_garden(has_garage: boolean): void
// }
// class HouseBuilder implements IBuilder {
//   house: House
//   constructor() {
//     this.house = new House()
//   }
//   set_walls(walls: string): void {
//     this.house.walls = walls
//   }
//   set_doors(doors: number): void {
//     this.house.doors = doors
//   }
//   set_windows(windows: number): void {
//     this.house.windows = windows
//   }
//   set_roof(roof: string): void {
//     this.house.roof = roof
//   }
//   set_has_garage(has_garage: boolean): void {
//     this.house.has_garage = has_garage
//   }
//   has_garden(has_garage: boolean): void {
//     this.house.has_garage = has_garage
//   }
//   build(): object {
//     return this.house
//   }
// }
// const valleyBuilder = new HouseBuilder()
// class Person {
//   name: string | null
//   age: number | null
//   position: string | null
//   company: string | null
//   city: string | null
//   zip: string | null
//   constructor(){
//     this.name = null
//     this.age = null
//     this.position = null
//     this.company = null
//     this.city = null
//     this.zip = null
//   }
// }
// class PersonBuilder {
//   person: Person
//   constructor(){
//     this.person = new Person()
//   }
//   get personal(): PersonalInfoBuilder {
//     return new PersonalInfoBuilder()
//   }
//   get job(): JobInfoBuilder {
//     return new JobInfoBuilder(this.person)
//   }
//   get address(): AddressInfoBuilder {
//     return new AddressInfoBuilder(this.person)
//   }
//   build(): Person {
//     return this.person
//   }
// }
// class PersonalInfoBuilder extends PersonBuilder {
//   person: Person
//   constructor(){
//     super()
//     this.person = new Person()
//   }
//   set_name(name: string): void {
//     this.person.name = name
//   }
//   set_age(age: number): void {
//     this.person.age = age
//   }
// }
// class JobInfoBuilder extends PersonBuilder {
//   person: Person
//   constructor(person: Person){
//     super()
//     this.person = person
//   }
//   set_position(position: string): void {
//     this.person.position = position
//   }
//   set_company(company: string): void {
//     this.person.company = company
//   }
// }
// class AddressInfoBuilder extends PersonBuilder {
//   person: Person
//   constructor(person: Person){
//     super()
//     this.person = person
//   }
//   set_city(city: string): void {
//     this.person.city = city
//   }
//   set_zip(zip: string): void {
//     this.person.zip = zip
//   }
// }

class Car {
    engine;
    color;
    model;
    gps;
    fuel_type;
    constructor() {
        this.engine = null;
        this.color = null;
        this.model = null;
        this.gps = null;
        this.fuel_type = null;
    }
}
class CarBuilder {
    car;
    constructor(car = new Car()) {
        this.car = car;
    }
    engine() {
        return new EngineBuilder(this.car);
    }
    design() {
        return new DesignBuilder(this.car);
    }
    fetures() {
        return new FeaturesBuilder(this.car);
    }
    build() {
        return this.car;
    }
}
class EngineBuilder extends CarBuilder {
    set_engine(engine) {
        this.car.engine = engine;
    }
}
class DesignBuilder extends CarBuilder {
    set_color(color) {
        this.car.color = color;
    }
    set_model(model) {
        this.car.model = model;
    }
}
class FeaturesBuilder extends CarBuilder {
    set_gps(gps) {
        this.car.gps = gps;
    }
    set_fuel_type(fuel_type) {
        this.car.fuel_type = fuel_type;
    }
}
const bmw = new Car();
const bmwBuilder = new CarBuilder();
const engineBuilder = bmwBuilder.engine();
const designBuilder = bmwBuilder.design();
const feturesBuilder = bmwBuilder.fetures();
engineBuilder.set_engine('m5');
designBuilder.set_color('black');
designBuilder.set_model('m');
feturesBuilder.set_gps(true);
feturesBuilder.set_fuel_type('fuel');
console.log(bmwBuilder.build());
