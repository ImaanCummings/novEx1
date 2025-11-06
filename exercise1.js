let a = 2 
let b = 4 
let c = 6

function multiply(a,b,c) {
    console.log(a*b*c);
    
}

multiply(a,b,c)


let x = 14
let y = 60

function convertToSeconds(x,y) {
    return
}

convertToSeconds(x,y)
console.log(x*y);


var F = 99.5
var C = (F - 32)*5/9

function fahrenheitToCelcius(F,C) {
    return
}
fahrenheitToCelcius(F,C)
console.log("Temperature in Celcius= " +C);



function stringToReverse(string) {
    return string
    .split('')
    .reverse()
    .join('');
}

console.log(stringToReverse("Imaan"));



function vowels(string) { 
    const lowerCaseString = string.toLowerCase();
    let vowelCount = 0;
    const vowels = ["a", "e", "i", "o", "u"];
    for (let index = 0; index < lowerCaseString.length; index++) {
        const char = lowerCaseString[index];

        if (vowels.includes(char)) {
                vowelCount++;
            }
        }
        return vowelCount;
}


let sentence = "My name is Imaan";
let count = vowels(sentence)

console.log(`The sentence "${sentence}" has ${count} vowels.`);




let number = prompt("Enter a number to check if it is prime:");
function isPrime(num) {
    if (num <= 1) {
        return false;
    }
    for (let i = 2; i <= Math.sqrt(num); i++) {
        if (num % i === 0) {
            return false;
        }
    }
    return true;   
}
console.log(isPrime(number));

