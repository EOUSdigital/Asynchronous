"use strict";

//  We do not need to study memory management, garbage collection, or the deeper internals of the JavaScript engine.

//  Synchronous callback: called as part of the current, ongoing execution.
//  Asynchronous callback: scheduled to run later, such as a setTimeout() callback.

//TODO  Lesson 08: DevTools Network Tab

//? Why the Network tab matters
//  When a website loads, it often makes requests to servers for information and resources. The browser's Network tab lets we inspect those requests and see what happens between the browser (client) and the server.

//* Opening the Network tab
//  In Chrome:
//  1. Open a website.
//  2. Right-click the page and select Inspect.
//  3. Select the Network tab.
//  4. Refresh the page while the Network tab is open.
//  We should see a list of network requests. Each row represents a request made by the browser.

//* What to look for
//  For now, concentrate on these four things:
//  Network detail          What it tells us
//  Name	                The resource or endpoint requested
//  Status	                Whether the request succeeded or failed (for example, 200 or 404)
//  Type	                The kind of resource requested
//  Method	                The HTTP method, such as GET or POST

//* When we select an individual request, DevTools provides more information:
//  - Headers: Request and response metadata, including the URL, method and status.
//  - Payload: Data sent with the request, when applicable.
//  - Preview: A convenient view of the response.
//  - Response: The actual response content returned by the server.
//  - Timing: How long different parts of the request took.

