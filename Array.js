const myArr=[0,1,2,3,4,5]

// console.log(myArr[0])
// myArr.push(6)
// myArr.pop() // It will remove the last value from the Array
console.log(myArr)
//hiii

myArr.unshift(9)
myArr.shift()// It will remove the value from the starting
console.log(myArr)

console.log(myArr.includes(9));// boolean value either true or false
console.log(myArr.indexOf(0));//if exist return index if not return (-1)

console.log(myArr)

const newArr= myArr.join();// it will convert all the data which is inside the Array into String
console.log(newArr) 
console.log(typeof(newArr));

//Slice ,Splice
console.log("A",myArr);

const myn1 = myArr.slice(1,3)//[1,2]
console.log(myn1)

console.log("B ", myArr)
const myn2 = myArr.splice(1,3)//[1,2]
console.log("c " ,myArr)
console.log(myn2)
