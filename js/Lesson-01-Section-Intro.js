"use strict";

//  We do not need to study memory management, garbage collection, or the deeper internals of the JavaScript engine.

//  Synchronous callback: called as part of the current, ongoing execution.
//  Asynchronous callback: scheduled to run later, such as a setTimeout() callback.

//TODO 01. Section introduction

//? The setTimeout() method

// Exercise 1 — Predict the output

console.log("Start");

setTimeout(() => {
    console.log("Timer");
}, 0);

console.log("End");

//  Question: What is the exact output order? And explain why.
// Answer: The output order is Start > End > Timer because the log will display first "Start" followed by the "End" and immediately "Timer". The callback is scheduled with a minimum delay of 0 ms, but it cannot run until the current synchronous JavaScript has finished.

//? Exercise 2 — 0 milliseconds

console.log("A");

setTimeout(() => {
    console.log("B");
}, 0);

setTimeout(() => {
    console.log("C");
}, 0);

console.log("D");

//  Question: What is the exact output order? Then explain why "B" and "C" appear in that order.
//  Answer: The output order is A > D > B > C because the log will display the current synchronous JavaScript. The callback is scheduled with a minimum delay of 0 ms and will run after the synchronous order, B first followed by C.

//? Exercise 3 — Callback or function call?

function greet() {
    console.log("Hello");
}

console.log("Start");

setTimeout(greet, 0);

console.log("End");

//  Answer these three questions:
//  1. What is the output order?
//  2. Which part is the callback?
//  3. Why is this:

//  1. The output order is "Start" > "End" > "Hello" because it calls the function after passes "Hello" to setTimeout() as a callback.
//  2. The callback is setTimeout(greet, 0); because is the function who calls the greet() function and call it when appropriate.
//  3. The setTimeout(greet, 0); is passing the greet() function, and does not follow the asynchronous pattern. setTimeout, call it later.

//?  One more exercise before we move on

function one() {
    console.log("One");
}

console.log("Start");

setTimeout(one, 0);

console.log("Middle");

one();

console.log("End");

//? The Call Stack
//  A call stack is a mechanism for an interpreter (like the JavaScript interpreter in a web browser) to keep track of its place in a script that calls multiple functions — what function is currently being run and what functions are called from within that function, etc.
//  - When a script calls a function, the interpreter adds it to the call stack and then starts carrying out the function.
//  - Any functions that are called by that function are added to the call stack further up, and run where their calls are reached.
//  - When the current function is finished, the interpreter takes it off the stack and resumes execution where it left off in the last code listing.
//  - If the stack takes up more space than it was assigned, a "stack overflow" error is thrown.

function first() {
    console.log("First — start");
    second();
    console.log("First — end");
}

function second() {
    console.log("Second");
}

first();

//  The output is:
//  1. First — start
//  2. Second
//  3. First — end

//? Exercise Example: Last In, First Out (LIFO)

function first() {
    console.log("First -start");
    second();
    console.log("First -end");
}

function second() {
    console.log("Second - start");
    third();
    console.log("Second - end");
}

function third() {
    console.log("Third");
}

first();

//  The output is:
//  1. First — start
//  2. Second — start
//  3. Third
//  4. Second — end
//  5. First — end

//  Notice the pattern:
//  1. first() starts and pauses when it calls second().
//  2. second() starts and pauses when it calls third().
//  3. third() finishes first.
//  4. second() resumes and finishes.
//  5. first() resumes and finishes last.

//! The key principle: a function that calls another function remains active on the stack until its own execution completes.

//? Exercise Example: Last In, First Out (LIFO)

function first() {
    console.log("First — start");
    second();
    console.log("First — end");
}

function second() {
    console.log("Second");
}

first();

//  The sequence is:
//  1. first() enters the call stack.
//  2. first() calls second() and pauses.
//  3. second() enters the top of the stack and executes.
//  4. second() finishes and its stack frame is removed.
//  5. first() resumes and logs "First — end".
//  6. first() finishes and its stack frame is removed.

//TODO Execution context

//  A — New execution context: Each time greet() function is called, JavaScript creates a new execution context for that invocation.
//  B — Execution context removed: When the call finishes, its execution context is removed from the call stack. The function itself is not automatically deleted from memory.

//? The key distinction to remember is:
//  Execution context = the environment in which a particular function call executes.
//  Call stack = the structure that tracks active function calls and the order in which they execute.
