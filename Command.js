"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
class Command {
}
class Light {
    recognized_devices;
    constructor() {
        this.recognized_devices = [1, 2, 3];
    }
    turnOn(id) {
        if (this.recognized_devices.includes(id)) {
            console.log("The light is on.");
        }
        else {
            console.log('Pultni tanimadim');
        }
    }
    turnOff(id) {
        if (this.recognized_devices.includes(id)) {
            console.log("The light is off.");
        }
    }
}
class Fan {
    start() {
        console.log('Fan start');
    }
    stop() {
        console.log('Fan stop');
    }
}
class FanCommand extends Command {
    fan;
    constructor(fan) {
        super();
        this.fan = fan;
    }
    execute() {
        this.fan.start();
    }
    undo() {
        this.fan.stop();
    }
}
class LightCommand extends Command {
    light;
    constructor(light) {
        super();
        this.light = light;
    }
    execute(id) {
        this.light.turnOn(id);
    }
    undo(id) {
        this.light.turnOff(id);
    }
}
class Button {
    history;
    state;
    id;
    constructor(id) {
        this.history = [];
        this.state = false;
        this.id = id;
    }
    click(command) {
        if (this.state) {
            this.history.pop()?.undo(this.id);
        }
        else {
            command.execute(this.id);
            this.history.push(command);
        }
    }
}
const light = new Light();
const command = new LightCommand(light);
const lg = new Button(3);
const samsung = new Button(5);
lg.click(command);
samsung.click(command);
//# sourceMappingURL=app.js.map