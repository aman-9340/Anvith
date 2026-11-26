const score = 400
console.log(score);

const balance = new Number(100)
console.log(balance);

console.log(balance.toString().length)
console.log(balance.toFixed(1));

const otherNumber = 123.8966

console.log(otherNumber.toPrecision(4))

const hunders= 100000
console.log(hunders.toLocaleString('en-IN'));

//=========MATHS===========
console.log(Math)
console.log(Math.abs(-4))// it will remove sign from the number and give absolute value

// console.log(Math.round(4.3));// it will give round value 
// console.log(Math.ceil(4.2))// it will give you like if the value in decimal like 4.2 than it will give 5
// console.log(Math.floor(4.2))//4
// console.log(Math.min(4,5,6,7))
// console.log(Math.max(4,5,6,7))

console.log(Math.random());
console.log((Math.random()*10)+1)

console.log(Math.floor((Math.random()*10))+1)

const min = 10
const max = 20

console.log(Math.floor(Math.random()*(max-min+1))+min)
