const name = "priyabrata"
const repoCount = 50

//console.log(name + repoCount + " Value");

console.log(`Hello my name is ${name} and my repo count is ${repoCount}`);

const gameName = new String('priyabrata-pk-com')

console.log(gameName[0]);
console.log(gameName.__proto__);
console.log(gameName.length);
console.log(gameName.toUpperCase());
console.log(gameName.charAt('2')); // latter kitne number m h yo pata lagata h
console.log(gameName.indexOf('t')); // character ki position pata lagata h


const newString = gameName.substring(0,4) // last wala count nhi hota h 
console.log(newString);

const anotherString = gameName.slice(-7,4)
console.log(anotherString);

const newStringOne = "   shadow   "
console.log(newStringOne);
console.log(newStringOne.trim());

const url = "https://shadow.com/shadow%20kar"

console.log (url.replace('20','-'))

console.log(url.includes('shadow'))

console.log(gameName.split('-'));
