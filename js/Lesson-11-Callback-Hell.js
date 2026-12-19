"use strict";

//  We do not need to study memory management, garbage collection, or the deeper internals of the JavaScript engine.

//  Synchronous callback: called as part of the current, ongoing execution.
//  Asynchronous callback: scheduled to run later, such as a setTimeout() callback.

//TODO  Module 10 - Lesson 11: Callback Hell

// Many functions are provided by JavaScript host environments that allow us to schedule asynchronous actions. In other words, actions that we initiate now, but they finish later.

//* Callback in callback
//  How can we load two scripts sequentially: the first one, and then the second one after it?
//  The natural solution would be to put the second loadScript call inside the callback.

//* Handling errors
//  What if the script loading fails? The callback should be able to react on that.

//* Pyramid of Doom
//  At first glance, it looks like a viable approach to asynchronous coding. And indeed it is. For one or maybe two nested calls it looks fine.
//  But for multiple asynchronous actions that follow one after another.

//  In the code:
//  1. We load 1.js, then if there’s no error…
//  2. We load 2.js, then if there’s no error…
//  3. We load 3.js, then if there’s no error – do something else (*).

//* The important distinction for this lesson is:
//  - Passing a callback describes how a function is given to another function.
//  - Nesting a callback describes where that function appears in the code.
//? A callback can be both passed and nested at the same time.


//? Example 101101:

function showMessage(name) {
    console.log("Welcome, " + name);
}

setTimeout(function() {
    showMessage("Alex");
}, 2000);

//  The sequence is:
//  1. We create a variable called name and assign it "Alex".
//  2. We pass an anonymous function to setTimeout.
//  3. After approximately two seconds, that anonymous function runs.
//  4. It calls showMessage(name), passing the value stored in name.
//  5. The console displays Welcome, Alex.
//  We can change the value of name to "Sarah", "John" or another name, and the same function will work.


//? Example 101102:

function getUser(callback) {
    setTimeout(function() {
        const user = {
            id: 42,
            name: "Alex",
        };

        console.log("User information received");

        callback(user);
    }, 1000);
}

//  Here:
//  - getUser(callback) defines a function.
//  - callback is a parameter that will receive another function.
//  - callback(user) executes that function and passes the user information to it.

function getOrders(userId, callback) {
    setTimeout(function() {
        const orders = ["Laptop", "Keyboard", "Mouse"];
        
        console.log("Orders received for users:", userId);
        
        callback(orders);
    }, 1000);
}

getUser(function(user) {
    getOrders(user.id, function(orders) {
        console.log("User:", user.name);
        console.log("Orders:", orders);
    });
});

//  Here:
//  - We call getUser().
//  - We pass an anonymous function as its argument.
//  - That anonymous function receives the user object through its parameter user.
//  - It then calls getOrders() using user.id.

//  What is happening?
//  1. First operation: getUser() starts and waits approximately one second.
//  2. First callback: The user information becomes available and is passed to the callback.
//  3. Second operation: The callback uses user.id to request that user's orders.
//  4. Second callback: Once the orders are available, they are displayed alongside the user's name.
//  The important detail is that we cannot request the user's orders until we have received the user information and obtained their ID.
//  This is a genuine dependency between two asynchronous operations.

//! When an asynchronous operation produces information required by the next operation, we place the next operation inside the callback which receives that information.


//? Example 101103:

function getUser(callback) {
    setTimeout(function() {
        const user = { id: 42, name: "Alex" };
        callback(user);
    }, 1000);
}

function getOrders(userId, callback) {
    setTimeout(function() {
        const orders = [
            { id: 101, item: "Laptop" },
            { id: 102, item: "Keyboard" },
            { id: 103, item: "Mouse" },
        ];
        callback(orders);
    }, 1000);
}

function getOrdersDetails(orderId, callback) {
    setTimeout(function() {
        const details = {
            id: orderId,
            status: "Dispatched",
        };
        callback(details);
    }, 1000);
}

getUser(function(user) {
    getOrders(user.id, function(orders) {
        getOrdersDetails(orders[0].id, function(details){
            console.log(user.name);
            console.log(orders[0].item);
            console.log(details.status);
        });
    });
});

//  The sequence is:
//  1. getUser() retrieves the user.
//  2. Its callback receives user.
//  3. getOrders() uses user.id to retrieve the orders.
//  4. Its callback receives orders.

//  We have three dependent operations:
//  - getUser() provides the user ID.
//  - getOrders() provides the order ID.
//  - getOrderDetails() provides the order status.

//! That is the important distinction: good function organisation does not automatically prevent Callback Hell. The difficulty comes from how we coordinate multiple dependent asynchronous operations.

