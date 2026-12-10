"use strict";

//  We do not need to study memory management, garbage collection, or the deeper internals of the JavaScript engine.

//  Synchronous callback: called as part of the current, ongoing execution.
//  Asynchronous callback: scheduled to run later, such as a setTimeout() callback.

//TODO  03. Under the Hood: How Async JS Works

//  Our goal in this lesson is to understand how JavaScript can arrange for work to happen later without blocking the rest of the code from running.

//* 1. Start with what we already know
//  Consider this code:

console.log("A");

function greet() {
    console.log("B");
}

greet();

console.log("C");

//  JavaScript executes synchronous code in order. The output is:   A   B   C
//  When JavaScript reaches greet(), it calls the function, executes its body, returns from the function, and continues with console.log("C").
//  Nothing surprising so far. The call stack helps JavaScript keep track of those active function calls.

//  Now let's introduce asynchronous behaviour.

//* 2. What happens when we use setTimeout()?

console.log("A");

setTimeout(() => {
    console.log("B");
}, 0);

console.log("C");

//  The output is:  A   C   B
//  Notice that B is printed last, even though the delay is 0 milliseconds. Why?
//  When JavaScript reaches setTimeout(), it registers a callback to be executed later. The callback does not run immediately as part of the current synchronous sequence. JavaScript continues to the next statement and prints C.
//  Once the current synchronous work has finished, the scheduled callback can run.
//  The important point is that setTimeout() does not pause the entire program and wait for the callback.

//* 3. The key pieces working together

//  For this lesson, we need to distinguish three things:
//  1. Call stack - Tracks the JavaScript function calls currently being executed.
//  2. Browser APIs - In a browser, facilities such as timers can handle waiting outside the JavaScript call stack.
//  3. Task queue and event loop - The task queue holds callbacks ready to be processed. The event loop coordinates when queued work can run, including waiting until the call stack is clear.

//! One useful clarification: the browser APIs, task queue and event loop are not all parts of the JavaScript call stack. They are separate parts of the environment that work together to support asynchronous behaviour.

//* 4. Trace the execution

console.log("Start");

setTimeout(() => {
    console.log("Timer");
}, 0);

console.log("End");

//  The exact output order is:
//  Start → End → Timer
//  The synchronous statements execute before the timer callback.

//  The callback is scheduled for later, allowing synchronous code to finish first.

//* 5. Consider this variation:

console.log("A");

setTimeout(() => {
    console.log("B");
}, 0);

setTimeout(() => {
    console.log("C");
}, 0);

console.log("D");

//  The exact output order is:
//  A → D → B → C

//  1. Synchronous code runs first. JavaScript prints A, schedules the first timer, schedules the second timer, and then prints D.
//  2. The callbacks run afterwards. Both timers have a delay of 0 milliseconds, but neither callback interrupts the synchronous code. In this example, the callbacks run in the order they were scheduled: B, then C.

//* 6. Imagine this code:

function doWork() {
    const start = Date.now();

    while (Date.now() - start < 2000) {
        // Keep JavaScript busy for approximately 2 seconds
    }

    console.log("Work finished");
}

setTimeout(() => {
    console.log("Timer callback");
}, 0);

doWork();

//  The output is:
//  1. Work finished
//  2. Timer callback

//  Here's why:
//  1. setTimeout() schedules the callback with a minimum delay of zero milliseconds. It does not pause JavaScript.
//  2. doWork() then runs synchronously and occupies the JavaScript call stack for approximately two seconds.
//  3. Even if the timer has already expired, its callback cannot interrupt the currently executing synchronous function.
//  4. Once doWork() finishes and the call stack becomes clear, the callback can run.

//  The key distinction: the timer's delay and the time JavaScript spends executing synchronous code are separate. The timer doesn't stop counting while synchronous code runs; rather, the callback must wait until JavaScript can process it.
//  Also, setTimeout() does not dictate the order of all code. Synchronous execution order, timer scheduling and the event loop all matter.

//! Important
//Q: Has the callback necessarily run as soon as the delay expires, or can it be ready to run but still waiting? Explain the difference.
//A: There are two separate events to distinguish:
//   1. The timer expires. The specified delay has elapsed, so the callback becomes eligible to run. It may be placed in the task queue, waiting to be processed.
//   2. The callback actually executes. JavaScript gets an opportunity to process that callback after the currently running synchronous code has finished.
//  The important distinction is that being ready to run is not the same as actually running.

//* Final check for Lesson 03

//  Consider this code:

console.log("First");

setTimeout(() => {
    console.log("Second");
}, 0);

function work() {
    console.log("Third");
}

work();

console.log("Forth");

//  Explain:
//  1. The exact output order is: First → Third → Forth → Second
//      1.1. console.log("First") executes immediately.
//      1.2. setTimeout() schedules the callback containing console.log("Second") to run later.
//      1.3. JavaScript continues executing synchronously. It calls work(), which prints "Third".
//      1.4. work() finishes, and JavaScript prints "Fourth".
//      1.5. Once the synchronous work finishes, the timer callback can run, printing "Second".
//  2. Even though the timer delay is zero, console.log('Second') cannot run immediately because the callback is scheduled for later. JavaScript continues executing the synchronous code, and the event loop allows the callback to run when the current execution has finished and the callback can be processed.
