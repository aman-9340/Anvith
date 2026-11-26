const marvel_hero=["thor","Ironman","spiderman"]
const dc_hero=["superman","flash","batman"]

// marvel_hero.push(dc_hero)// [ 'thor', 'Ironman', 'spiderman', [ 'superman', 'flash', 'batman' ] ]

// console.log(marvel_hero);
// console.log(marvel_hero[3][2])

const allHeros = marvel_hero.concat(dc_hero)// concat will return the freah array
console.log(allHeros)

const all_new_heros = [...marvel_hero,...dc_hero]
console.log(all_new_heros)

another_array = [1,2,3,4,5,[6,7,8],9,10,[11,12,[13,14,15]]]
const real_another_array = another_array.flat(Infinity)
console.log(real_another_array)

console.log(Array.isArray("Aman"))
console.log(Array.from("Aman"))
console.log(Array.from({name:"Aman"}))// interesting

let score1=100;
let score2 =200;
let score3 = 300;
console.log(Array.of(score1,score2,score3));

console.log(Array(1,2))