// const isUserloggedIn = true
// if(2 ==="2"){
// console.log("executed")
// }
const score =100

if(score<=100){
    let power ="fly"// if i use var instead of let than it will accessiable outside the scope
    console.log(`User power: ${power}`)

}
//Else if looping concept
// const age =18
// if(age>18){
//     console.log(`Eligible for vote`)
// }
// else if (age<18){
//     console.log(`not eligible for vote`)
// }
// else{
//     console.log(`you can marry`)
// }

const userLoggedIn = true
const debitCard = true
const loggedInFromGoogle = false
const loggedInFromEmail=true
if (userLoggedIn && debitCard && 2==2){
    console.log("Allow to buy course")
}
if(loggedInFromGoogle || loggedInFromEmail){
  console.log(`User logged in`)
     
}
