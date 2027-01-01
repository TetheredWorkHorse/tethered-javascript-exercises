let str =[];
const repeatString = function(string,num) {
    if(num > 0){
        for(let i=0; i<num;i++){
            str.push(string)
        } return str.concat().join('')
    }
    else{
        return console.log('ERROR');
    }
};

// Do not edit below this line
module.exports = repeatString;
