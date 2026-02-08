class Component {
}
// This is leaf
class File extends Component {
    name;
    constructor(name) {
        super();
        this.name = name;
    }
    show() {
        console.log(`File name: ${this.name}`);
    }
}
// Composite
class Folder extends Component {
    children;
    name;
    constructor(name) {
        super();
        this.children = [];
        this.name = name;
    }
    add(name) {
        this.children.push(name);
    }
    show() {
        this.children.forEach(child => console.log(child));
    }
}