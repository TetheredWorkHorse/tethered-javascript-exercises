// My Solution to the problem, but the same doesn't work

// let arr = [1, 2, 3]; 
// function shuffle(arr){
//     for (let i = 0; i < arr.length; i++){ 
//         arr[i] = arr[Math.floor(Math.random() * 3)]; 
//     } 
// } 
// console.log(shuffle(arr));

// Javascript-info's 1st solution, that has probability bias.
// function shuffle(array) {
//   array.sort(() => Math.random() - 0.5);
// }

// // counts of appearances for all possible permutations
// let count = {
//   '123': 0,
//   '132': 0,
//   '213': 0,
//   '231': 0,
//   '321': 0,
//   '312': 0
// };

// for (let i = 0; i < 10000; i++) {
//   let array = [1, 2, 3];
//   shuffle(array);
//   count[array.join('')]++; 
//                            //this step looks up the value (eg. 123) inside the
//                            //count object declared above to fetch its corresponding
//                            //value, and then the post-fix '++' increments it by 1
//                            //per iteration if the looked-up key is found in the 
//                            // object.
// }

// // show counts of all possible permutations
// for (let key in count) {   
//                            //since the variable 'count' points to a non-array object,
//                            //'for...in' loop is used instead of 'for...of'
//   console.log(`${key}: ${count[key]}`);
// }

// Javascript-info's solution that uses Fisher-Yates shuffle algorithm that perfectly aligns with the solution to return array randomization without probability bias: -

function shuffle(array) {
  for (let i = array.length - 1; i > 0; i--) {
    let j = Math.floor(Math.random() * (i + 1)); // random index from 0 to i
    [array[i], array[j]] = [array[j], array[i]]; //this step is an array 
                                                 //destructuring concept that has not been explained in the entire module so far.
  }
}

// counts of appearances for all possible permutations
let count = {
  '123': 0,
  '132': 0,
  '213': 0,
  '231': 0,
  '321': 0,
  '312': 0
};

for (let i = 0; i < 10000; i++) {
  let array = [1, 2, 3];
  shuffle(array);
  count[array.join('')]++;
}

// show counts of all possible permutations
for (let key in count) {
  console.log(`${key}: ${count[key]}`);
}