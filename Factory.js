
// class Factory {
//   send(type){
//     if (type == 'email') {
//       console.log('email');
//     }else if(type == 'sms'){
//       console.log('sms');
//     }else if(type == 'push'){
//       console.log('push');
//     }
//   }
// }

// class Circle {
//   draw() {
//     console.log("Drawing a Circle");
//   }
// }

// class Square {
//   draw() {
//     console.log("Drawing a Square");
//   }
// }

// class Triangle {
//   draw() {
//     console.log("Drawing a Triangle");
//   }
// }

// class ShapeFactory {
//   create(type) {
//     if (type === "circle") {
//       return new Circle();
//     } else if (type === "square") {
//       return new Square();
//     } else if (type === "triangle") {
//       return new Triangle();
//     } else {
//       throw new Error("Unknown shape type");
//     }
//   }
// }