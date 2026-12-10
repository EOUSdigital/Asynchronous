"use strict";

//  We do not need to study memory management, garbage collection, or the deeper internals of the JavaScript engine.

//  Synchronous callback: called as part of the current, ongoing execution.
//  Asynchronous callback: scheduled to run later, such as a setTimeout() callback.

//TODO  02. Under the Hood: Thread of Execution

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

// -------------------------------------------

const username = "Alex";

function greet() {
    const message = "Hello, " + username;
    console.log(message);
}

greet();

//  The output is:
//  Hello, Alex
