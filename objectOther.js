// const tinderUser =new Object()//{}

const tinderUser = {}
tinderUser.id="12345asd"
tinderUser.name="Aman"
tinderUser.isLoggedIn=false
console.log(tinderUser)

const regularUser={email:"am@cogni.com",
    fullname:{
        userfullname:{
        firstname:"aman",
        latname:"khare"
        }
    }
}

console.log(regularUser.fullname.userfullname.latname)

const obj1 ={1:"a",2:"b"}
const obj2 ={3:"a",4:"b"}
// const obj3 ={obj1,obj2}
// console.log(obj3)

// const obj3 =Object.assign({},obj1,obj2)
const obj3={...obj1,...obj2}
console.log(obj3)

const users=[
    {
        id:1,
        email:"h@gmail.com"
    },
     {
        id:2,
        email:"h@gmail.com"
    },
     {
        id:3,
        email:"h@gmail.com"
    }
]

users[1].email
console.log(tinderUser);

console.log(Object.keys(tinderUser));// dataType Array (when return output)
console.log(Object.values(tinderUser));
console.log(Object.entries(tinderUser));

// for the property is exist in the Object or not
console.log(tinderUser.hasOwnProperty('isLoggedIn'))

const course={
    coursename:"js in hindi",
    price:"999",
    courseInstructor:"Aman"
}

const {courseInstructor:instructor}=course

console.log(instructor)

