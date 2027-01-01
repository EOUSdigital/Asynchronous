"use strict";

//  We do not need to study memory management, garbage collection, or the deeper internals of the JavaScript engine.

//  Synchronous callback: called as part of the current, ongoing execution.
//  Asynchronous callback: scheduled to run later, such as a setTimeout() callback.

//TODO  Module 10 - Lesson 13: Callback To Promise Refactor

//* The objective is to take a function that uses a callback to report its result and refactor it so that it returns a Promise instead.

//  Simplified callback-based example:

function getDelivery(callback) {
    setTimeout(() => {
        callback("Delivery information received");
    }, 2000);
}

//  The function uses a callback to communicate its result.
//  After refactoring, the function will return a Promise instead. The caller will then be able to handle the result using .then() and .catch().

//  The important distinction is:
//  - Callback approach: the function calls another function when the operation finishes.
//  - Promise approach: the function returns a Promise representing the operation, which the caller can handle.


//? Plain-English pseudocode describing what the function does.
//  1. Define a getDelivery function that accepts a callback parameter.
//  2. Inside the function, schedule an asynchronous operation using setTimeout().
//  3. After approximately 2,000 milliseconds, invoke the supplied callback.
//  4. Pass the delivery information to the callback.

//? Pseudocode when getDelivery() is called, it should:
//  1. Create a Promise.
//  2. Schedule the asynchronous operation to run after approximately 2,000 milliseconds.
//  3. Return the Promise to the caller.
//  4. When the asynchronous operation finishes, call resolve() and pass it the delivery information.
//  5. Use .then() to handle the fulfilled Promise and receive the delivery information.

//! Solution

function getDelivery() {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            resolve("Delivery information received");
        }, 3000);
    });
};

//? The complete flow:
//  1. getDelivery() defines the function.
//  2. return new Promise(...) creates and immediately returns a Promise.
//  3. setTimeout() schedules the asynchronous operation.
//  4. resolve() fulfils the Promise with the delivery message after approximately 3 seconds.

const deliveryPromise = getDelivery();

deliveryPromise.then((message) => {
    success("Success:", message);
});

//  5. .then() receives that message through its message parameter.
//  6. success() displays the message.
