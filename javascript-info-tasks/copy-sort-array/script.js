// My Solution
let arr = ["HTML", "JavaScript", "CSS"];
let sorted = copySorted(arr);
function copySorted(arrInput){
    let arrayCopy = arrInput.slice(0);
    return arrayCopy.sort((a,b) => a.localeCompare(b))
}
console.log('Array copy after sorting: '+sorted);
console.log('Original array: '+arr);

// Javascript-info's elegant Solution
// function copySorted(arr) {
//   return arr.slice().sort();
// }

// let arr = ["HTML", "JavaScript", "CSS"];

// let sorted = copySorted(arr);

// console.log( sorted );
// console.log( arr );