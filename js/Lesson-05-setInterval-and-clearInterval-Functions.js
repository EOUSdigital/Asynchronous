"use strict";

//  We do not need to study memory management, garbage collection, or the deeper internals of the JavaScript engine.

//  Synchronous callback: called as part of the current, ongoing execution.
//  Asynchronous callback: scheduled to run later, such as a setTimeout() callback.

//TODO  Lesson 05 — setInterval() and clearInterval()

//  Repeat an action at regular intervals and stop that repetition when needed.

//* 1. Using setInterval()
//  Imagine we want to print a message every two seconds.

setInterval(() => {
    console.log("Hello again!");
}, 2000);

//  This looks very similar to setTimeout(), but there is one important difference:
//  - setTimeout() schedules a callback to run once.
//  - setInterval() schedules a callback to run repeatedly, at the specified interval.
//  Here, the callback is scheduled to repeat approximately every 2,000 milliseconds (two seconds). It does not guarantee execution at exact two-second intervals, because JavaScript may be busy processing other work.

//* 2. Stopping repetition with clearInterval()
//  If we leave the interval running, it continues scheduling repetitions until it is cancelled or the environment stops it.

//  We can store the interval ID and use it to stop the repetition:

const intervalId = setInterval(() => {
    console.log("Hello again!");
}, 2000);

clearInterval(intervalId);

//  In this example, the interval is cancelled immediately, so the callback will not run if it has not already started.

//? Notice the pairing:
//  Start or schedule                   Stop or cancel
//  setTimeout()                        clearTimeout()
//  setInterval()                       clearInterval()
//  Each pair has a different purpose. Use the matching cancellation function for the timer we have created.

//? Exercise

//* Consider this code:

console.log("Start");

const intervalId = setInterval(() => {
    console.log("Tick");
}, 1000);

setInterval(() => {
    clearInterval(intervalId);
    console.log("Stopped");
}, 3200);

console.log("End");

//  The actual output is:
//  1. console.log("Start") prints Start immediately.
//  2. setInterval() schedules the Tick callback to repeat approximately every second.
//  3. setTimeout() schedules a separate callback to run after approximately 3.2 seconds.
//  4. console.log("End") prints End immediately. Neither timer pauses synchronous execution.
//  5. The interval callback prints Tick repeatedly while the interval remains active.
//  6. After approximately 3.2 seconds, the timeout callback calls clearInterval(intervalId), stopping further repetitions, then prints Stopped.

//  We use setTimeout() to schedule a one-time callback that will stop the interval after approximately 3.2 seconds.

//* Next check

let count = 0;

const intervalId = setInterval(() => {
    count++;
    console.log(count);

    if (count === 3) {
        clearInterval(intervalId);
        console.log("Finished");
    }
}, 1000);

//  The actual output is: 1 → 2 → 3 → Finished
//  1. set the "count" variable with let that can declares re-assignable, block-scoped local variables, optionally initializing each to a value.
//  2. set the "intervalId" variable with const that cannot be changed through reassignment using the assignment operator, but if a constant is an object, its properties can be added, updated, or removed.
//  3. setInterval() schedules the "Finished" callback to repeat approximately every second.
//  4. count will increment (++) operator increments (adds one to) its operand and returns the value before or after the increment, depending on where the operator is placed.
//  5. console.log(count); prints the number counted immediately.
//  6. if statement executes a statement if a specified condition is truthy. In this case "if" "count" is strictly equal(===) with 3
//  7. After approximately 1 second, the timeout callback calls clearInterval(intervalId), stopping further repetitions, then prints "Finished".


//* Quick check
//  What is the key difference between these two pairs?
//  - setTimeout() and clearTimeout()
//  - setInterval() and clearInterval()

//* How often the scheduled callback runs.
//  - setTimeout() schedules a callback to run once after a specified delay. clearTimeout() cancels it if it has not run yet.
//  - setInterval() schedules a callback to run repeatedly, at approximately the specified interval. clearInterval() stops future repetitions.

//? setInterval() & clearInterval(): Complete
//  - setInterval() repeats a callback at approximately regular intervals.
//  - clearInterval() stops future repetitions.
//  - setTimeout() schedules a callback to run once after a delay.
//  - clearTimeout() cancels a pending timeout.
//  - Timer delays are approximate, and callbacks don’t interrupt synchronous JavaScript execution.
