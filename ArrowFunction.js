const user={
    username:"Aman",
    price:999,
    welcomeMessage:function(){
        console.log(`${this.username},welcome to website`);
      console.log(this) 
      // output of console.log(this)
      //Aman,welcome to website
// {
//   username: 'Aman',
//   price: 999,
//   welcomeMessage: [Function: welcomeMessage]        
// }
// Deepu,welcome to website
// {
//   username: 'Deepu',
//   price: 999,
//   welcomeMessage: [Function: welcomeMessage]        
// }
    }
}
user.welcomeMessage()//Aman,welcome to website
user.username="Deepu"// here we are not hardcoded the value we just refering the context
user.welcomeMessage()//Deepu,welcome to website

console.log(this)

function chai(){
    let username ="hitesh"
    console.log(this.username)
}
chai();

// const addTwo = (num1,num2) =>{
//     return num1 + num2
// }
// const addTwo = (num1,num2) => (num1 + num2)

//whenever we want to return the object we need to set that into paranthesis(object)
const addTwo = (num1, num2) => ({username:"aman"})

console.log(addTwo(4,5))