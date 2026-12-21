let arr = [5,3,8,1];
function filterRange(arr,a,b){
    return arr.filter((num) => (num>=a && num<=b));
}
let filteredRange = filterRange(arr,1,4);
console.log('Filtered Array: '+filteredRange);
console.log('Orignal Array: '+arr);