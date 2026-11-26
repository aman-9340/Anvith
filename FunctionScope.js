let a=300
if(true){
    let a = 10
    const b=20
    console.log("INNER ", a)
}

console.log(a);
// console.log(b)
// console.log(c)

function one(){
    const name= "Aman"
    function two(){
        const website="youtube"
        console.log(name);
    }
    console.log(website)
    two()
}
//one()

//+++++++++++++++++++Interesting+++++++++++++++++++++
console.log(addone(5))
function addone(num){
    return num + 1
}

// console.log(addtwo(7))// not define

const addTwo =function(num){
    return num + 2
}

