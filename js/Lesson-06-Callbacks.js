"use strict";

//  We do not need to study memory management, garbage collection, or the deeper internals of the JavaScript engine.

//  Synchronous callback: called as part of the current, ongoing execution.
//  Asynchronous callback: scheduled to run later, such as a setTimeout() callback.

//TODO  Lesson 06 — Callbacks

//  A callback is a function passed to another function so it can be called later or at an appropriate point during that function’s work.

//* Here’s a simple example:

function greet(name) {
    console.log("Hello, " + name);
}

function processUser(callback) {
    callback("Alex");
}

processUser(greet);

//  The actual output is: Hello, Alex


//* Exercise Consider Printing

function sayHello() {
    console.log("Hello!");
}

const result = sayHello();
console.log(result);

//  The output is:
//  Hello!
//  undefined


//* One small exercise

//  Consider this code:

function getName() {
    return "Alex";
}

const person  = getName();
console.log(person);

//  The console will display "Alex", and the value stored in person is "Alex". The function returns "Alex" and the variable person is equal to any given return by the function. The console.log(person) prints the person value immediately.

//* Consider this code:

function greet() {
    console.log("Hello!");
}

function processUser(callback) {
    callback();
}

processUser(greet);

//  Question: What gets printed, and which line actually causes greet to run?
//  Solution:
//  1. processUser(greet) calls processUser and passes the greet function to it.
//  2. Inside processUser, the parameter callback now refers to the greet function.
//  3. callback() is the line that actually calls greet and prints "Hello!".

//  Remember: greet is the function being passed; callback() is how that function is called inside processUser.


//* The callback receives a value:

function greet(name) {
    console.log(("Hello, " + name));
}

function processUser(callback) {
    callback("Alex");
}

processUser(greet);

//  Question: When JavaScript executes callback("Alex"), which parameter receives the value "Alex" — callback or name?
//  Solution: The parameter "name" will receive the value "Alex". The greet function is passed into processUser. The parameter callback now refers to that function. Because callback refers to greet, this is effectively the same as calling: greet("Alex"). 

//  When greet("Alex") runs, its parameter name receives "Alex".
//  Think of it as two separate jobs:
//  - callback holds a reference to the function.
//  - name receives the string argument passed to that function.
//  The output is Hello, Alex.


//* Let's consolidate what we have learned

function greet(name) {
    console.log("Hello, " + name);
}

function processUser(callback) {
    callback("Sam");
}

processUser(greet);

//  Solution and key steps:
//  1. processUser(greet) passes the greet function into processUser.
//  2. The parameter callback refers to greet.
//  3. callback("Sam") calls greet, passing "Sam" as its argument.
//  4. The name parameter receives "Sam".
//  5. console.log() prints Hello, Sam.

//! A callback is a function passed to another function so that the receiving function can call it.


//* Follow up:

//  If we change this line: 
processUser(greet);

//  to this: 
processUser(greet());

//  Question: Would the greeting still work as intended? Explain what happens when greet() is evaluated first.
//  Solution: JavaScript executes greet() immediately, but "name" is undefined. The greet() prints "Hello, undefined" and returns: undefined (because there is no return statement).

//  Solution and key steps:
//  1. JavaScript evaluates greet() first.
//  2. Because no argument is supplied, name is undefined.
//  3. greet() prints Hello, undefined.
//  4. Because greet() has no return statement, its return value is undefined.
//  5. JavaScript then calls processUser(undefined).
//  6. Inside processUser, callback("Sam") attempts to call undefined as a function, causing a TypeError.


//* When does a callback run?

function sayHello() {
    console.log("Hello!");
}

function doSomething(callback) {
    console.log("Start");
    callback();
    console.log("End");
}

doSomething(sayHello);

//  Key steps:
//  1. doSomething(sayHello) passes the sayHello function to doSomething.
//  2. callback() calls the function received through the callback parameter.
//  3. console.log() displays a message in the console.

//  Your task, without running the code, tell me:
//  1. What three messages will appear in the console?
//  1. The messages that will appear in the console will be Start, Hello, and End

//  2. In what order will they appear?
//  2. The output order is: Start → Hello → End

//  3. Does sayHello run immediately during the execution of doSomething, or is it scheduled to run later?
//  3. The sayHello function runs immediately during the execution of doSomething because it is not scheduled to run later. Does not have setup a setTimeout() that schedule a callback to run once or a setInterval() that schedule a callback to run repeatedly, at the specified interval. 


//* Can we predict the difference?

function sayHello() {
    console.log("Hello!");
}

function doSomething(callback) {
    console.log("Start");

    setTimeout(callback, 0);

    console.log("End");
}

doSomething(sayHello);

//  The only meaningful change is that we now use setTimeout(callback, 0) instead of callback().

//  Answer these three questions:
//  1. What is the output order?
//  1. The output order is: Start → End → Hello

//  2. Does sayHello() run before or after console.log("End")?
//  2. The sayHEllo() function will run after console.log("End") because setTimeout() schedules the callback rather than calling it directly.

//  3. Why does not a delay of 0 make the callback run immediately?
//  3. 3. The callback will not run immediately even if the delay is 0 because it is included inside setTimeout. It will follow the setTimeout protocol with a 0 milliseconds delay and run immediately, JavaScript completes all the tasks.

//  The execution sequence:
//  1. Print Start.
//  2. Schedule callback with setTimeout(callback, 0).
//  3. Print End — synchronous execution continues.
//  4. Run the timer callback when it is eligible and JavaScript can process it.


//* Next exercise: Let's test your understanding

//  Consider this code:

function first() {
    console.log("First");
}

function second(callback) {
    console.log("Second");
    callback();
    console.log("Third");
}

console.log("Start");
second(first);
console.log("End");

//  Without running the code, answer these two questions:
//  1. What is the exact output order?
//  1. The output order is: Start → Second → First → Third → End

//  2. Why does first() run at that particular point in the sequence?
//  2. The first() runs in this particular order because is called by the second() in synchronous order. In this execution we do not have asynchronous.

//  Execution sequence:
//  1. Print Start.
//  2. Call second(first).
//  3. Print Second.
//  4. Execute callback(), which calls first() and prints First.
//  5. Return from first() and continue inside second(), printing Third.
//  6. Finish second() and print End.

//! The key principle: a synchronous callback runs when the receiving function calls it, and the receiving function continues after the callback finishes.


//* A callback that receives data

function showResult(value) {
    console.log("Result:", value);
}

function calculate(callback) {
    console.log("Calculating...");
    callback(10 + 5);
    console.log("Done");
}

calculate(showResult);

//  Without running the code, tell me:
//  1. What is the exact output, in order?
//  1. The output order is: Calculating... → Result: 15 → Done

//  2. What value does the parameter value receive?
//  2. The parameter receives a value of 15.

//  3. Why does showResult receive that value?
//  3. The showResult receives the calculated callback() value and is transferred when it is called in calculate(showResult).

//  Execution sequence:
//  1. calculate(showResult) passes the showResult function to calculate.
//  2. The parameter callback refers to showResult.
//  3. callback(10 + 5) evaluates 10 + 5 to 15 and calls showResult(15).
//  4. The parameter value receives 15.
//  5. showResult prints Result: 15, then execution returns to calculate, which prints Done.

//! Notice an important detail: the callback isn't returning the calculated value. The calculate function passes the value 15 into the callback as an argument.


//* Next exercise: Follow the value

//  Consider this code:

function double(number) {
    return number * 2;
}

function processNumber(callback) {
    const result = callback(5);
    console.log(result);
}

processNumber(double);

//  Take your time. Answer these questions in your own words:
//  1. What number is passed into double?
//  1. The number passed into double is 5.

//  2. What does double return?
//  2. Double return 10.

//  3. What value is stored in result?
////  3. We store 5 in the result variable.
//  3. Since callback refers to double, the expression callback(5) evaluates to 10. Therefore, result stores 10, not 5.

//  4. What appears in the console, and why?
////  4. On the console, it will appear 10 because this is the result of the print.
//  4. The result stores the callback's return value, not the original argument passed into the callback.


//* Execution sequence together

function double(number) {
    return number * 2;
}

function processNumber(callback) {
    const result = callback(8);
    console.log(result);
}

processNumber(double);

//! Solution:

//  Step 1 — Pass the function

processNumber(double);

//  This passes the double function to processNumber. The parameter callback now refers to double.
//  One small correction: we are not passing double to a function called calculate. We are passing it to processNumber.

//  Step 2 — Call the callback

const result = callback(8);

//  Because callback refers to double, this is equivalent to:

const result = double(8);

//  Notice that result does not refer to the double function. It will store the value returned by calling that function.

//  Step 3 — Calculate and return

return number * 2;

//  - number receives 8.
//  - number * 2 calculates 16.
//  - double(8) returns 16.

//  That returned value goes back to the assignment in processNumber.

//  Step 4 — Store and print

const result = callback(8);
console.log(result);

//  The assignment becomes effectively:
const result = 16;

//  Therefore, the console prints:
16

//  The important distinction: the argument goes into the function; the returned value comes out of the function and is stored in result.


//* Practice the same idea once more

//  We will keep the structure identical and change only the number.

function double(number) {
    return number * 2;
}

function processNumber(callback) {
    const result = callback(6);
    console.log(result);
}

processNumber(double);

//! Solution

//  The value stored in the result is 12 because the argument goes into the function; the returned value comes out of the function and is stored in result.

//  Execution sequence:
//  1. processNumber(double) passes the double function to processNumber.
//  2. callback(6) calls double(6).
//  3. double receives 6 and returns 12.
//  4. result stores 12.
//  5. console.log(result) prints 12.


//* Next challenge: Can we trace a different return value?

function addFive(number) {
    return number + 5;
}

function processNumber(callback) {
    const result = callback(6);
    console.log(result);
}

processNumber(addFive);

//  Without running the code, tell me:
//  1. What value does number receive?
//  1. The number will receive a value of 6.

//  2. What value does addFive return?
//  2. The addFive function will return a value of 11.

//  3. What value is stored in result?
//  3. The value stored in the result is 11.

//  4. What appears in the console?
//  4. The console will print 11.

//  Reviewed execution trace:
//  1. Argument: callback(6) calls addFive(6), so number receives 6.
//  2. Return value: addFive calculates 6 + 5 and returns 11.
//  3. Assignment: result receives and stores 11.
//  4. Console: console.log(result) prints 11.


//* Next challenge: Does every callback return a value?

function showNumber(number) {
    console.log(number);
}

function processNumber(callback) {
    const result = callback(6);
    console.log("Result:", result);
}

processNumber(showNumber);

//  Your task:
//  1. What will appear in the console, in order? 
//  1. The console will print:
//      A. Result: 6
//      B. 6

//  2. And what value will be stored in result?
//  2. The value stored in the result is 6 because it is the only value available in both functions.

//! Here's what happens:
//  1. processNumber(showNumber) passes the showNumber function as the callback.
//  2. callback(6) calls showNumber(6).
//  3. showNumber prints 6. It has no return statement, so its return value is undefined.
//  4. result therefore stores undefined.
//  5. console.log("Result:", result) prints Result: undefined.

//  The actual output is:
//  A. 6
//  B. Result: undefined

//! The important distinction is that the value 6 is passed into the callback, but the callback doesn't return that value. Printing a value doesn't automatically return it.

//* Consider this example:

function greetUser(name, callback) {
    console.log("Hello, " + name);

    setTimeout(callback, 2000);
}

function sayGoodbye() {
    console.log("Goodbye!");
}

greetUser("Alex", sayGoodbye);
console.log("Welcome!");

//  There are two key ideas here:
//  - sayGoodbye is passed as a callback to greetUser.
//  - setTimeout schedules that callback to run after approximately two seconds, rather than calling it immediately.

//  Solution
//  Tell me the output order, including which message appears after approximately two seconds.
//  The output order is: Welcome! → Hello, Alex → Goodbye!

//  Then explain briefly why sayGoodbye does not run immediately.
//  The sayGoodbye function does not run immediately because it will wait for greetUser to complete.

//  Feedback

//  Step 1: JavaScript calls greetUser

greetUser("Alex", sayGoodbye);
//  Two arguments are passed into the function:
//  - "Alex" is assigned to the parameter name.
//  - sayGoodbye is passed as a function to the parameter callback.
//  Notice that we write sayGoodbye, not sayGoodbye(). We are passing the function itself, not calling it immediately.

//  Step 2: The first message is printed

console.log("Hello, " + name);
//  Since name contains "Alex", the console immediately displays: Hello, Alex

//  Step 3: The callback is scheduled

setTimeout(callback, 2000);
//  This tells JavaScript to schedule the callback to run after a delay of approximately two seconds.
//  It does not pause the execution of greetUser for two seconds. The function continues, reaches its closing brace and finishes.

//  Step 4: JavaScript continues with the next line

console.log("Welcome!");
//  This runs without waiting for the timer. The console now displays: Welcome!

//  Step 5: The timer callback runs
//  After approximately two seconds, when JavaScript is able to process the scheduled callback, sayGoodbye runs and prints: Goodbye!

//  The complete output order is therefore:
//  Hello, Alex
//  Welcome!
//  Goodbye!

//  Your original answer had the first two messages in the wrong order. Your second explanation was close, but the reason isn't that sayGoodbye waits for greetUser to complete alone. It waits for the timer delay to expire and for JavaScript to be able to process the callback.

//  One thing to take away
//  We do not need to answer another question about this example yet. First, make sure this sequence makes sense:

//! greetUser starts → prints the greeting → schedules the callback → finishes → prints Welcome! → the timer callback prints Goodbye!.


//* Our next step: build something

//  Imagine we are building a simple notification system. One function performs an action, then calls another function to report that the action has finished.

//  Pseudocode
//  1. I must create a notification system.
//  2. I need two functions. One will perform an action, then the second function will must report the complete action.

function performAction() {
    console.log("A new day!");
}

function completeAction(callback) {
    callback();
    console.log("Action complete!");
}

completeAction(performAction);

//  Execution sequence:
//  1. completeAction(performAction) calls completeAction and passes the performAction function to it.
//  2. The parameter callback refers to performAction.
//  3. callback() calls performAction, which prints "A new day!".
//  4. Once that callback finishes, JavaScript continues to the next line and prints "Action complete!".


//* Extended design

function performAction(message) {
    console.log(message);
}

function completeAction(callback) {
    console.log("A new day!");
    callback("Time to learn JavaScript!");
    console.log("Action complete!");
}

completeAction(performAction);

//  Execution sequence:
completeAction(performAction);
//  1. performAction is handed to completeAction.
//  2. callback now refers to performAction.
callback("Time to learn JavaScript!");
//  3. The callback is called with a message.
//  4. performAction receives that message as its message parameter.
//  5. console.log(message) prints it.

//  Important callback skills:
//  - Passing a function without executing it.
//  - Calling that function through a callback parameter.
//  - Passing information into the callback when calling it.


//* Project: A simple daily activity sequence

function performAction(newMessage) {
    console.log(newMessage);
}

function completeAction(callback, message) {
    callback(message);
    console.log("Action complete!");
}

completeAction(performAction, "Time to practise coding!");

//  Execution sequence:
//  1. performAction is passed to completeAction.
//  2. The parameter callback refers to performAction.
//  3. callback(...) executes performAction and passes it the message.
//  4. performAction prints the message.
//  5. Execution returns to completeAction.
//  6. "Action complete!" is printed.
