import { checkPrime } from './math.js';
const testValues = [2, 4, 7, 11, 15, 23, 25, 29];
console.log("Prime Number Validation");
testValues.forEach(function(num) {
    const result = checkPrime(num);
    let status = "";
    if (result === true) {
        status = "is Prime";
    } else {
        status = "is Not Prime";
    }
    console.log("Number: " + num + " | Status: " + status);
});