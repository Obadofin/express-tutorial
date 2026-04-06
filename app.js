function printMe() {
    return "Cocaine is GOOD for you";
}

printMe();

//-------------------------------
function printThis(param) {
    console.log(param);
}

printThis("tapas");

//-------------------------------
const printMeAgain = function () {
    return "Loud is GOOD for you";
}

printMeAgain();


//-------------------------------
const printMeAgainWithParam = function (a, b) {
    return `${a} ${b}`;
}

console.log(printMeAgainWithParam("Loud", "is GOOD for you"));
console.log(printMeAgainWithParam(10, 20));

//-------------------------------
function sum (c, d) {
    return c + d;
}

console.log(sum(60, 3));

//-------------------------------
//default parameter
function calc(x, y=0) {
    return (2 * (x + y));
}

console.log(calc(2, 3));
console.log(calc(2));

//-------------------------------
//rest parameter
function collectThings(o, ...p) { //there can only be one rest parameter (...y) in a function
    console.log(o);
    console.log(p);
}

collectThings(1, 2, 3, 4, 5, 6, 7, 8, 9);

//-------------------------------
//arrow function - fat arrow syntax
const sho = (u, v) => {
    return u + v;
}

console.log(sho(5, 6));

const lai = (k, l) => k + l;

console.log(lai(5, 9));

//-------------------------------
//nested function
function outer() {
    console.log('outer');
    function inner() {
        console.log('inner');
    }
    inner();
}
outer();

//function scope
function doSomething() {
    let x = 10;
    const y = 20;
    var z = 30;

    return `${x} ${y} ${z}`;
}

console.log(doSomething());

//closures
//nested/inner functions are closures
function ita (h){ 
    function inu (j){
        return h + j;
    }
    return inu;
}

const itaReturn = ita(10);

console.log(itaReturn(29));
console.log(itaReturn);
console.log(ita(10)(4));


//callback function
function greet(name, callback) {
    console.log(`Hello ${name}`);
    callback(); // calling the callback 
}

function sayBye() {
    console.log("Goodbye!");
}

greet("Daniel", sayBye); // passing the callback function as an argument

//higher order function = takes a function as an argument or returns a function
const doMath = (a, b, operation) => operation(a, b);   //const doMath = function(a, b, operation) {
//return operation(a, b);
//}

const add = (x, y) => x + y; //function add(x, y) {
//return x + y;
//}

console.log(doMath(5, 10, add)); // passing the add function as an argument

//pure function = always returns the same output for the same input and has no side effects
function sayGreeting(name) {
    const greeting = "Hola";
    return `${greeting} ${name}`;
}

console.log(sayGreeting("Jimi"));

//IIFE - Immediately Invoked Function Expression
(function(how) {
    console.log("I ran immediately it became " + how);
})("Loud");

//function execution / call stack

function firstFunction() {
    secondFunction();
}

function secondFunction() {
    thirdFunction();
}

function thirdFunction() {
    console.log("Hello from the third function!");
}

firstFunction();

//recursion - used to call a function within itself
function foo() {
    console.log('foo');
    foo();
}

//foo(); // this will cause a stack overflow error because it calls itself indefinitely

//always give a base condition to stop the recursion
function fetchWater(count) {
    if (count === 0) { // base condition
        console.log('No more water left!');// do something
        return;
    }
    console.log('Fetching water...'); // do something
    fetchWater(count - 1); // recursive call
}

fetchWater(20);