//singleton
//object.create

//object literals
const mySym = Symbol("key1")
const JsUser={
    name:"Aman",
    "full name":"Aman Khare",
    [mySym]:"myKey2",
    age:18,
    location:"jaipur",
    email:"amankhare@gmail.com",
    isLoggedIn:false,
    LastLoginDays:["Monday","Satarday"]
}

console.log(JsUser.email)
console.log(JsUser["email"])
console.log(JsUser["full name"])
console.log(JsUser[mySym])

JsUser.email ="aman.khare@gle.com"
// Object.freeze(JsUser);
JsUser.email ="aman.khare@google.com"
console.log(JsUser)

JsUser.greeting = function(){
    console.log("hello js user")
}
JsUser.greetingTwo = function(){
    console.log(`hello js user,${this.name}`)
}
console.log(JsUser.greeting());
console.log(JsUser.greetingTwo());