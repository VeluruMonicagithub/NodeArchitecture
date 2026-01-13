# Node.js Internals: 
## 1. Node.js Architecture
Node.js isn't a programming language it is  a runtime environment that allows JavaScript to run outside the browser. Its architecture is composed of several layers that work together to handle asynchronous operations.

#### JavaScript Engine (V8): 
Developed by Google for Chrome, this engine converts JavaScript code into machine code that the computer can understand.

#### Node.js Core APIs: 
These are built-in JavaScript modules like fs, http,OS, and path that provide high-level functions for developers to interact with the system.

#### Native Bindings: 
This is the glue layer written in C++ that connects the JavaScript Core APIs to the underlying C++ libraries like libuv.

#### libuv: 
A C library that handles system operations. It manages the Event Loop and the Thread Pool.

#### Event Loop:
 The heart of Node.js. It continuously checks for finished tasks and moves their callbacks to the execution stack.

# 2. What is libuv?
libuv is a multi-platform C library specifically designed for Node.js to handle asynchronous I/O.

#### Why Node.js needs libuv
JavaScript is single-threaded, meaning it can only do one thing at a time. Without libuv, Node.js would stop and wait every time it tried to read a file or make a network request. libuv allows Node.js to "delegate" these tasks to the operating system or its own internal threads, keeping the main thread free.

#### Responsibilities of libuv
Event Loop Management

Asynchronous I/O

Child Processes

Thread Pool



# 3. The Thread Pool
While the Event Loop runs on a single thread, libuv maintains a collection of extra threads known as the Thread Pool. By default, it usually has 4 threads.

#### Why Node.js uses a thread pool
Not every operation is asynchronous at the OS level. Some tasks are CPU-intensive or blocking. libuv offloads these heavy tasks to the thread pool so they don't freeze the main Event Loop.

#### Operations handled by the Thread Pool
File I/O

Cryptography

Compression

DNS Lookups

# 4. Worker Threads
Worker Threads are a feature  that allows developers to run JavaScript code in parallel on multiple threads.
#### Why are worker threads needed?
Node.js is great for I/O but historically bad at heavy computation like video encoding or complex data processing. If you run a massive loop on the main thread, your entire server freezes. Worker Threads solve this by letting you run that heavy code on a separate CPU core.
#### Difference: 
## Thread Pool (libuv)

Managed automatically by Node.js/libuv

Handles specific internal I/O tasks

Background C++ threads

## Worker Threads

Managed manually by the developer

Handles custom, CPU-heavy JS logic

Separate instances of V8/JavaScript

# 5. Event Loop Queues
The Event Loop doesn't just process everything in one big pile,it uses specific queues to prioritize tasks.

#### Micro Task Queue
This queue has the highest priority. The Event Loop will not move to the next phase until the Micro Task Queue is completely empty.

Examples: process.nextTick(), Resolved Promises (.then(), .catch()).

#### Macro Task Queue (Callback Queue)
This queue handles larger, more traditional asynchronous operations.

Examples: setTimeout(), setInterval(), I/O callbacks, and setImmediate().

#### Execution Priority
Main Thread: Synchronous code executes first.

Micro Task Queue: Checked immediately after the current operation finishes (before moving to the next loop phase).

Macro Task Queue: Checked during specific phases of the Event Loop (e.g., Timers phase, Poll phase).

Crucial Rule: If a Micro Task schedules another Micro Task, the loop will stay there and execute it before ever touching a setTimeout or I/O callback.






