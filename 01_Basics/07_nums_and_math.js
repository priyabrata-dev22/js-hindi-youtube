const score = 400
// console.log(score);

const balance = new Number(100)
// console.log(balance);

// console.log(balance.toString().length); // number and length bata tha h
// console.log(balance.toFixed(3)); // point declair karta h

const otherNumber = 123.8964
// console.log(otherNumber.toPrecision(3)); // decimal k bad use hota h.Ex if 3 = 124,4 = 123.9

const hundreds = 1000000
// console.log(hundreds.toLocaleString('en-IN')); // coma use hota h

// ++++++++++++++++++++++++++++++++ Maths ++++++++++++++++++++++++++++++++++++

// console.log(Math);
// console.log(Math.abs(-4)); // abs = absolute value(neg value ko positive karta h bas)
// console.log(Math.round(4.8)); // round figure number deta h
// console.log(Math.ceil(4.2)); // upper wala number choose karega, Ex 4.2 = 5
// console.log(Math.floor(4.7)); // down wala number choose karega, Ex 4.7 = 4
// console.log(Math.min(4, 3, 6, 8));
// console.log(Math.max(4, 3, 6, 8));

console.log(Math.random()); // 0 to 1 se random value dega
console.log((Math.random()*10) + 1); // 1 to 10 se value dega
console.log(Math.floor(Math.random()*10) + 1);

const min = 10
const max = 20
console.log(Math.floor(Math.random() * (max - min + 1)) + min) // (Formula) value minn 10 ayaga