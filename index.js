// const fistTime = performance.now()
// for(let i = 0; i<= 100000; i++){
//     console.log(i);
// }
// const endTime = performance.now()
// console.log(`The code took ${endTime - fistTime} cv ms`);

// console.time('task')
// for(let i = 0; i <= 100; i++){
//     console.log(i);
// }
// console.timeEnd('task')

const firstArray = [];
const secondArray = [];
for(let i = 1; i <= 600000; i++){
    if (i <= 300000){
        firstArray.push(i)
    }
    secondArray.push(i)
}
                        //  map
console.log('Total first array for me', firstArray.length);
console.log('Total second array for me', secondArray.length);

console.time('map1')
const firstUserList = firstArray.map((number)=>({number: number}));
console.timeEnd('map1')

console.time('map2')
const secondUserList = secondArray.map((number)=>({number: number}));
console.timeEnd('map2')  
                        // find

console.time('find');
// const user = secondUserList.find((user)=> user.userId === 500000)
                        //   index Time
const user = secondUserList[400000]
console.timeEnd('find')