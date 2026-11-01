// Dates 

let myDate = new Date()
// console.log(myDate.toString());
// console.log(myDate.toDateString());
// console.log(myDate.toLocaleString());
// console.log(typeof myDate); // object

// let myCreatedDate = new Date(2005, 11, 21) //  thats mean 21.03.2026, bcz month 0 se start hota h
// let myCreatedDate = new Date(2026, 2, 21, 6, 7)
// let myCreatedDate = new Date("2006-03-22")
let myCreatedDate = new Date("12-21-2005")
// console.log(myCreatedDate.toLocaleString());

// let myTimeStamp = Date.now()

// console.log(myCreatedDate.getTime());
// console.log(Math.floor(Date.now()/1000));

let newDate = new Date()
console.log(newDate);
console.log(newDate.getMonth() + 1);
console.log(newDate.getDay());

// `${newDate.getDay()} and the time `


// newDate.toLocaleString('defaule',{
//     weekday: "long" // ctrl + space dabane se automatic ajata h
// })