// My solution with assistance from Gemini tool:
function unique(arr) {
  return arr.filter((item,index) => (index === arr.indexOf(item)));
}

let strings = ["Hare", "Krishna", "Hare", "Krishna",
  "Krishna", "Krishna", "Hare", "Hare", ":-O"
];

console.log('Originalarray contents: '+strings);
console.log('Unique array Elements:'+unique(strings) ); // Hare, Krishna, :-O

// Javascript-info's solution that my run into a performance for large arrays.
function unique1(arr) {
  let result = [];

  for (let str of arr) {
    if (!result.includes(str)) {
      result.push(str);
    }
  }

  return result;
}

let strings1 = ["Hare", "Krishna", "Hare", "Krishna",
  "Krishna", "Krishna", "Hare", "Hare", ":-O"
];

console.log( unique1(strings1) );