"use strict";

//  We do not need to study memory management, garbage collection, or the deeper internals of the JavaScript engine.

//  Synchronous callback: called as part of the current, ongoing execution.
//  Asynchronous callback: scheduled to run later, such as a setTimeout() callback.


//TODO MODULE 10 - LESSON 12: PROMISES

//  Lesson 12 coverage will include:
//  1. What Promises are and their three states.
//  2. Creating a Promise with new Promise().
//  3. Fulfilling a Promise using resolve().
//  4. Rejecting a Promise using reject().
//  5. Receiving a fulfilled result using .then().
//  6. Handling a rejected result using .catch().

//  A Promise is a JavaScript object that represents the eventual result of an asynchronous operation.

//  A Promise has three possible states:
//  1. Pending: The operation has not finished.
//  2. Fulfilled: The operation completed successfully.
//  3. Rejected: The operation failed.

//  A Promise starts as pending and eventually settles as either fulfilled or rejected.
//  Once settled, its state cannot change.

//  1. CREATING A PROMISE

//  new Promise() creates a Promise object.

//  The executor function (resolve, reject) runs immediately and synchronously.
//  - resolve() fulfils the Promise.
//  - reject() rejects the Promise.

const deliveryPromise = new Promise((resolve, reject) => {

    // This message appears immediately.
    console.log("Executor started");

    // setTimeout schedules its callback to run later.
    setTimeout(() => {

        console.log("Timer finished");

        // Fulfil the Promise with a result.
        resolve("Your delivery has been dispatched!");

    }, 2000);

    // This message appears before "Timer finished", without waiting for the two-second timer.
    console.log("Executor finished");

});


//  2. CONTINUING AFTER CREATING THE PROMISE

console.log("Promise created");

//  3. RECEIVING THE PROMISE RESULT WITH .then()

// .then() registers a callback to run when the Promise is fulfilled.

// The message parameter receives the value passed to resolve().

deliveryPromise.then((message) => {

    console.log(message);

})



//  4. IMPORTANT POINTS TO REMEMBER
//  - The Promise executor runs immediately.
//  - setTimeout() schedules its callback for later.
//  - JavaScript does not wait for the timer to finish.
//  - The Promise remains pending until resolve() or reject() is called.
//  - .then() handles the fulfilled result.
//  - The Promise changes state only once.

//  Verified that:
//  - Executor started appears immediately when the Promise is created.
//  - Executor finished appears without waiting for the timer.
//  - Promise created appears next, confirming that JavaScript continues executing after the Promise constructor returns.
//  - Timer finished appears after approximately two seconds.
//  - Your delivery has been dispatched! appears when the Promise is fulfilled and its .then() callback runs.


//! Example

const firstPromise = new Promise((resolve, reject) => {
    resolve(
        new Promise((innerResolve) => {
            setTimeout(() => {
                innerResolve("Delivery dispatched!");
            }, 2000);
        })
    );
});

//  Here is what happens:
//  1. firstPromise is created.
//  2. resolve() receives another Promise.
//  3. firstPromise adopts the eventual outcome of that inner Promise.
//  4. firstPromise remains pending while the inner Promise is pending.
//  5. After approximately two seconds, the inner Promise fulfils.
//  6. firstPromise fulfils with "Delivery dispatched!".


//* .catch()

//? 1. What does .catch() do?
//  So far, .then() was used to handle a Promise that fulfils successfully.

//  But what happens if the operation fails?
//  .catch() is used to register a callback that handles a Promise rejection. The callback receives the rejection reason, allowing us to respond appropriately rather than leaving the failure unhandled.

//? 2. The first .catch() example
//  It was simulated a delivery failure by calling reject() instead of resolve().

const deliveryPromise = new Promise((resolve, reject) => {

    console.log("Delivery request started");

    setTimeout(() => {
        reject("Delivery could not be dispatched!");
    }, 2000);
});

deliveryPromise.then((message)=> {
    
    console.log(message);
    
    })
    .catch((error) => {
        console.log("Delivery error:", error);
    });

//? 3. What happens?
//  1. The Promise is created and starts pending.
//  2. The executor schedules the timer.
//  3. After approximately two seconds, reject() is called.
//  4. The Promise becomes rejected.
//  5. The .then() callback does not run because the Promise was not fulfilled.
//  6. The .catch() callback runs and receives the rejection reason through its error parameter.

//  Expected console output:
//  - Delivery request started
//  - Delivery error: Delivery could not be dispatched!

//  The .catch() does not prevent the failure. It gives us a way to handle it.

//* Important distinctions:
//  - If the .catch() callback finishes normally, the returned Promise is fulfilled.
//  - If the .catch() callback throws an error, the returned Promise is rejected.


//! Your practice: Delivery Status

//  Create a small delivery Promise with the following requirements:
//  1. Create a Promise representing a delivery request.
//  2. Use setTimeout() to simulate the delivery process.
//  3. If the delivery succeeds, fulfil the Promise with a success message.
//  4. If the delivery fails, reject the Promise with a failure message.
//  5. Use .then() to handle the successful outcome.
//  6. Use .catch() to handle the failed outcome.

//* Pseudocode

// START

// 1. START THE OPERATION:
// Create a Promise and start the simulated asynchronous operation.
// Allow the operation to complete.

// 2. DETERMINE AND SETTLE THE PROMISE:
// Determine whether the delivery succeeded or failed.
// If successful, call resolve() to fulfil the Promise with a success value.
// If unsuccessful, call reject() to reject the Promise with a rejection reason.

// 3. HANDLE THE OUTCOME:
// Use .then() to receive the fulfilment value and handle the successful result.
// Use .catch() to receive the rejection reason and handle the failure.

// END


deliveryPromise.then(
    (message) => {
        console.log("Success:", message);
    },
    (error) => {
        console.log("Failure:", error);
    }
);

deliveryPromise
    .then((message) => {
        console.log("Success:", message);
    })
    .catch((error) => {
        console.log("Failure:", error);
    });


//* The work can be organised into three stages:
//  1. Start: Create the Promise and simulate the asynchronous delivery operation.
//  2. Settle: Use resolve() if delivery succeeds, or reject() if it fails.
//  3. Handle: Use .then() for success and .catch() for failure.


//! Exercise distinguish separate responsibilities

//  1. Operation: Start and simulate an asynchronous task.

function success(label, message) {
    console.log(label, message);
}

function failure(label, error) {
    console.log(label, error);
}

const deliveryRequest = new Promise((resolve, reject) => {
    const deliverySucceeds = true;
    setTimeout(() => {
        if (deliverySucceeds) {
            resolve("Delivery was successful");
        } else {
            reject("Delivery was unsuccessful");
        }
    }, 3000);
});

//? A few things to notice:
//  - new Promise(...) creates the Promise.
//  - (resolve, reject) => { ... } is the executor function.
//  - setTimeout() simulates the delay.
//  - resolve("Delivery was successful") fulfils the Promise when the timer finishes.
//  - reject("Delivery was unsuccessful") 


deliveryRequest
    .then((message) => {
        success("Success:", message);
    })
    .catch((error) => {
        failure("Failure:", error);
    });

//? The code is correctly organised:
//  1. Function definitions: success() and failure() define reusable instructions.
//  2. Promise creation: new Promise() creates the asynchronous operation.
//  3. Outcome simulation: deliverySucceeds provides the information that determines the outcome.
//  4. Conditional logic: if...else selects the appropriate outcome.
//  5. Promise settlement: resolve() fulfils the Promise; reject() rejects it.
//  6. Promise handling: .then() and .catch() handle the respective outcomes.
//  7. Function calls: success() and failure() display the messages.

//? You have successfully demonstrated:
//  - Creating and defining your own functions.
//  - Passing arguments into functions through parameters.
//  - Creating a Promise.
//  - Simulating an asynchronous operation with setTimeout().
//  - Using if...else to determine an outcome.
//  - Settling a Promise with resolve() or reject().
//  - Handling the outcome with .then() and .catch().

