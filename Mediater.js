class Light {
  turnOn() {
    console.log("Light is turned on.");
  }
  turnOff() {
    console.log("Light is turned off.");
  }
}

class Camera {
  turnOff () {
    console.log("Camera is turned off.");
  }
  turnOn () {
    console.log("Camera is turned on.");
  }
}

class HeatingSystem {
  constructor() {

  }
  turnOn() {
    console.log("Heating system is turned on.");
  }
  turnOff() {
    console.log("Heating system is turned off.");
  }
}

class SmartHomeHub {
  constructor(){
    this.camera = new Camera()
    this.heatingSystem = new HeatingSystem()
    this.light = new Light()
  }

  notify(event){
    if(event == 'low'){
      this.heatingSystem.turnOn()
    }

    if(event == 'high'){
      this.heatingSystem.turnOff()
    }
  }
}