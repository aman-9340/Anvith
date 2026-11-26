
const account_id="123887878787845326"
let account_email="aman.khare2412@gmail.com"
var account_password="1234256"

accountCity="Jaipur"

account_email="amankh@gmail.com"
account_password="342526"
accountCity="Bangaluru"

/*
prefer not to use var 
Because of issue in block scope and functional Scope
*/ 
 
console.log(account_id)
console.table([account_email,accountCity,account_password])


"use strict"; // treat all JS code as newer version 
//alert(3+3)// We are using node.js, not browser

let age=18
let isLoggedIn=false
let state;

// Primitive Data Type
//number =>2 to power 53
//bigint
//String
//boolean=>true/false
//null=>standalone value
//undefine=>
//symbol

//object

console.log(typeof age)
console.log(typeof undefined);
console.log(typeof null)

//Datatype Conversion Confusion

let score="33"

console.log(typeof score);
console.log(typeof (score));

let valueInNumber =Number(score)
console.log(typeof valueInNumber)
console.log("Aman");
console.log(valueInNumber)
//"33" =>33
//"33abc" =>NaN
//true =>1; false => 0
let isLoggedin = 0 //""=>false  "hitesh"=>true

let booleanIsLoggedIn = Boolean(isLoggedin)

console.log(typeof booleanIsLoggedIn);
console.log(booleanIsLoggedIn);
// console.log("Aman");

let isString=""

let stringType= Boolean(isString);
console.log(typeof stringType)


 //primitive data Type
 //7 type : String ,Number, Boolean ,null,undefined,symbol,BigInt
// symbol - for making thing unique

const scor = 100
const scoreValue =100.3

const isLogged =false
const outsideTemp = null

let userEmail;

const id = Symbol('123')
const anotherId = Symbol('123')
// console.log("khare");
console.log(id===anotherId)


const bigNumber = 6282639373938393n


 //Refrence (Non primitive)

 //Array , Objects ,Functions

 const heros =["Shaktiman","nagraj","doga"];

 let myObj={
    name :"hitesh",
    age:22
 }

 const myFunction= function(){
    console.log("hello world");
 }

 console.log(typeof heros);


 /// heap Area (Non-primitive) and stack Area (primitive)

 let myYoutubename ="hiteshchoudhary"

 let anothername = myYoutubename 
 anothername ="amanaurCode"

 console.log(myYoutubename)
 console.log(anothername)


 let userone={
    email:"user@google.com",
    name:"aman"
 }

 let userTwo = userone 
 userTwo.email="hitesh@google.com"
console.log(userone.email)
console.log(userTwo.email)

console.log(1+"2");//12
console.log("1"+2);//12
console.log("1"+2+2)//122
console.log(1+2+"2");//32
