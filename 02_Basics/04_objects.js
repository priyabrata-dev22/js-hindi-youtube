// const tinderUser = new Object()
const tinderUser = {}

tinderUser.id = "123abc"
tinderUser.name = "Flash"
tinderUser.isLoggedIn = false

// console.log(tinderUser);

const regularUser = {
    fullname: {
        userfullname:{
            firstname: "Priyabrata",
            lastname: "Kar",
        }
    }
}
// console.log(regularUser.fullname.userfullname.firstname);

const obj1 = {1: "a", 2: "b"}
const obj2 = {3: "a", 4: "b"}
const obj5 = {5: "a", 6: "b"}

// const obj3 = { obj1, obj2}
// const obj3 = Object.assign({},obj1,obj2,obj5)

const obj3 = {...obj1, ...obj2, ...obj5}
// console.log(obj3);

const users = [
    {
        id: 1,
    email: "p@gmail.com"
    },
     {
        id: 1,
    email: "p@gmail.com"
    },
     {
        id: 1,
    email: "p@gmail.com"
    },
]

users[1].email
// console.log(tinderUser);

// console.log(Object.keys(tinderUser)); // very important
// console.log(Object.values(tinderUser));
// console.log(Object.entries(tinderUser)); // key value ko array banata he

// console.log(tinderUser.hasOwnProperty('isLoggedIn')); // property check karta h

// Lecture 5

const course = {
    coursename: "js in hindi",
    price: "999",
    courseInstructor: "shadow"
}

// course.courseInstructor

const {courseInstructor: instructor} = course
// console.log(courseInstructor);
console.log(instructor);

// const navbar = ({company}) => { // its call de-structureing

// }
// navbar(company = "Microsoft"

[
    {},
    {},
    {}
]