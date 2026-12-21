function camelize(string){
    return string
        .split("-")
        .map((item,index) => ((index === 0) ? item :item[0].toUpperCase()+item.slice(1)))
        .join('');
}
console.log(camelize("border-left-width"));
console.log(camelize("background-color"));
console.log(camelize("list-style-image"));
console.log(camelize("-webkit-transition"));