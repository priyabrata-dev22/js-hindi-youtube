// Primitive

// 7 types : String, Number, Boolearn, null, undefined, Symbol, BigInt

const score = 100
const scoreValue = 100.3

const isLoggedIn = false;
const outsideTemp = null;
let userEmail;

const id = Symbol('123')
const anotherId = Symbol('123')

console.log(id === anotherId);

// const bigNumber = 358894981581388n


// Reference (Non primitive)

// Array, Objects, Functions

const heros = ["shaktiman", "naagraj", "doga"]; // values
let myObj = { // Object
    name: "shadow", 
    age: 20,
}

const myFunction = function(){
    console.log("Hellow world");
}

console.log(typeof scoreValue);

//+++++++++++++++++++++++++++++++++++++++++++++++++++++++++++

//  Stack  use on(Primitive), Heap (Non-Primitive)

let myYoutubeName = "priyabrataKarcom"

let anotherName = myYoutubeName;
anotherName = "shadowcom"

console.log(myYoutubeName);
console.log(anotherName);

let userOne = {

    email: "user@google.com",
    upi: "user@ybl"
}

let userTwo = userOne 

userTwo.email = "priyabrata@.com"

console.log(userOne.email);
console.log(userTwo.email);
