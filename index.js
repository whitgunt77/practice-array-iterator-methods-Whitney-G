// Task 1: Adding and Removing Elements
let fruits = ["apple", "banana", "cherry"];
fruits.push("orange");                     // Add to end
fruits.shift();                            // Remove first item ("apple")
fruits.unshift("grape");                   // Add to beginning
console.log("Task 1 (Fruits):", fruits);   // Expected: ["grape", "banana", "cherry", "orange"]


// Task 2: Query and Access
let colors = ["red", "blue", "green", "blue", "yellow"];
let includesResult = colors.includes("blue");
let firstIndex = colors.indexOf("blue");
let lastIndex = colors.lastIndexOf("blue");
let queryResults = [includesResult, firstIndex, lastIndex];
console.log("\nTask 2 (Query Results):", queryResults);    // Expected: [true, 1, 3]


// Task 3: Combining Arrays
let teamA = ["Alice", "Bob"];
let teamB = ["Charlie", "Diana"];
let allTeams = teamA.concat(teamB);
allTeams.push("Eve");
console.log("\nTask 3 (All Teams):", allTeams);    // Expected: ["Alice", "Bob", "Charlie", "Diana", "Eve"]


// Task 4: Extracting and Splicing
let numbers = [10, 20, 30, 40, 50];
// slice(start, end) - end is exclusive
let middleNumbers = numbers.slice(1, 3);
// splice(start, deleteCount, item1, item2)
numbers.splice(3, 2, 60, 70);
console.log("\nTask 4 (middleNumbers):", middleNumbers);   // Expected middleNumbers: [20, 30]
console.log("Task 4 (numbers):", numbers);               // Expected numbers: [10, 20, 30, 60, 70]


// Task 5: Sorting and Reversing
let scores = [85, 70, 95, 60, 75];
scores.sort();                             // Sorts ascending
scores.reverse();                          // Reverse the order
console.log("\nTask 5 (Scores):", scores);   // Expected: [95, 85, 75, 70, 60]