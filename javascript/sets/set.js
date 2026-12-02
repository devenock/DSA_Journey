// Understanding What Sets are in JavaScript
// Sets in javascript stores a collection of unique values hence you can easily know if a value/property already exist easily.
// There are different methods of interacting with sets in javascript: add, has, log, etc
// create a set
let users = new Set();
// add values to the set
users.add("Mike");
users.add("John");

// check whether a value already exist in the set
console.log(users.has("Mike"));

console.log(users);

// under the hood, sets uses hashing for its implementation which facilitates rapid storage and retrieval.
// Sets provides constant time operations, meaning that the time taken to add, delete or check an item in a Set remains the same
// regardless of the size of the Set.
// PRACTICAL BENEFITS OF USING SETS:
// 1. Sets have numerous practical uses in database management, data analysis and more. For example consider tracking unique website visitor:

let visitors = new Set();
visitors.add("user123"); // A visitor
visitors.add("user345"); // Another visitor

// Check if a user has visited before
if (visitors.has("user123")) {
  console.log("This user has visited before!"); // "This user has visited before!"
}
