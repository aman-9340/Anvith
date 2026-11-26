function sayMyName(){
   console.log("A")
       console.log("m")
       console.log('a')
       console.log('n')

}
// sayMyName()
// function addTwoNumber1(number1,number2){
//     console.log(number1+number2)
// }
// addTwoNumber1(3,4)
function addTwoNumber(number1,number2){
    let result = number1+number2
    return result
}

const result =addTwoNumber(3,5)
// console.log("Result :",result)

function loginUserMessage(username){
    //if(!username)
    if(username ===undefined){
        console.log("please enter a username");
        return
    }
    return `${username} just logged in`
}
console.log(loginUserMessage())

// function calculateCartPrice(...num1)// Rest Operator just same like spread operator
// {
// return num1
// }
// console.log(calculateCartPrice(4,5,6,7))

// function calculateCartPrice(val1,val2,...num1)// Rest Operator just same like spread operator
// {
// return num1
// }
// console.log(calculateCartPrice(4,5,6,7))

const user ={
    username : "Aman",
    price :"1000"
}

function handelObject(anyobject){
    console.log(`Username is ${anyobject.username} and price is ${anyobject.price}`)
}
// handelObject(user);
handelObject({
    username : "Aman",
    price :"1000"
}
)

const newArray=[200,400,300]

function returnArray(getArray){
    return getArray;
}
console.log(returnArray([200,300,400]))