function add7(num) 
{ 
    return alert('The result is: ' +(Number(num) + 7)); 
}

function multiply(a,b)
{
    return alert('The product \'a x b\' is: '+(Number(a) * Number(b)));
}

function capitalize(input)
{
    return alert('The capitalized string is: '+(input.charAt(0).toUpperCase()+input.slice(1)));
} 

function lastLetter(input)
{
    return alert('The last letter is: '+(input.charAt(input.length -1)));
}

add7(prompt('Enter a number to iterate by 7:'));
multiply(prompt('Enter the number \'a\':'),
         prompt('Enter the number \'b\':'));
capitalize(prompt('Enter a string to capitalize:'));
lastLetter(prompt('Enter a string:'));