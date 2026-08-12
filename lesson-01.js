"use strict";

// Lesson 1: The Client and Server Model.
// Your standalone code and written observations for this lesson live here,
// as code and comments. The site work happens in the stretch-records folder.
//
// Step 4: how many requests did the single page load make? List three by name.
//13 requests. 3 examples: index.html, script.js, asake.jpg
// Step 6: which files changed when you added the sixth artist, which did not,
// and why is that separation the point?
//FIles that changed are artists.json and script.js. It is useful to separate artist cards from the main code, because i can now change the artist info without changing js script file.
//Artists is now also a reusable piece of code.
// Step 7: paste the console error the broken artists.json produced.
//Adding a trailing comma didnt work in vs code since prettier automatically corrected me. After several attempts I decided to "break" the file another way and removed a comma between items in array.
//Here is the response i received in a browser console: Uncaught (in promise) SyntaxError: Expected ',' or ']' after array element in JSON at position 633 (line 32 column 3)
//I suppose the error I would see if i added a trailing comma would be "unexpected character in JSON..."
// Step 8: build one artist object, JSON.stringify() it, log the text,
// JSON.parse() it back, and log one property of the result.
const artist = {
  name: "CL",
  genre: "Rap",
};

const string = JSON.stringify(artist);
console.log(string);

const back = JSON.parse(string);
console.log(back.genre);
// STRETCH, step 9: describe your page as a system. Name the client, name the
// server, and state what the request asked for and what the response carried.
