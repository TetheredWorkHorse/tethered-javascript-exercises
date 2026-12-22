let array = [5,3,8,1];
let minVal = array.reduce((acc,curr) => (curr < acc) ? curr : acc);
let maxVal = array.reduce((acc,curr) => (curr > acc) ? curr : acc);
let a = parseInt(prompt(`Enter a value for (a) between ${minVal} - ${maxVal}:`));
let b = parseInt(prompt(`Enter a value for (b) between ${minVal} - ${maxVal}:`));
function filterRangeInPlace(arr, a, b){
    arr.splice(0,arr.length,arr.filter(item => (item>=a && item<=b)));
}
console.log('Content before modification: '+array)
filterRangeInPlace(array,a,b);
console.log('Content after modification: '+array);

//Javascript-info's elegant solution
// function filterRangeInPlace(arr, a, b) {

//   for (let i = 0; i < arr.length; i++) {
//     let val = arr[i];

//     // remove if outside of the interval
//     if (val < a || val > b) {
//       arr.splice(i, 1);
//       i--;
//     }
//   }

// }

// let arr = [5, 3, 8, 1];

// filterRangeInPlace(arr, 1, 4); // removed the numbers except from 1 to 4

// alert( arr );