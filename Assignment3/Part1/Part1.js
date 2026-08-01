//Part1: NodeInternals:

//Q1:
/* It's the system that lets Node.js do multiple things without waiting for each one to finish before starting the next.
It keeps checking if there's a finished task ready to run, and executes it when the current code is done.
*/

//____________________________________________________________________________________________________________//

//Q2:
/*Libuv is the engine working behind Node.js. It's the one that actually makes async operations possible 
— it manages the Event Loop, the Thread Pool, and talks to the operating system to handle things like files, networking, and timers.
*/

//____________________________________________________________________________________________________________//

//Q3:
/* 
Node sends the async task to Libuv.
Libuv either handles it directly (like network requests) or gives it to a background thread (like file reading).
Once it's done, the result goes into a queue.
The Event Loop picks it up and runs it when the main code isn't busy.
*/

//____________________________________________________________________________________________________________//

//Q4:
/*
Call Stack: where your code is running right now, one function at a time.
Event Queue: where finished async tasks wait for their turn to run.
Event Loop: the manager that checks if the Call Stack is empty, and if so, moves the next task from the Queue into it.
*/

//____________________________________________________________________________________________________________//

//Q5:
//It's a group of background threads (4 by default) used for heavy tasks that can't run purely async, like file system operations.

//____________________________________________________________________________________________________________//

//Q6:
/* Blocking: the code stops everything else until it finishes (fs.readFileSync()).
Non-Blocking: the code starts the task and lets the rest of the program continue, then comes back with the result later (fs.readFile()).
*/