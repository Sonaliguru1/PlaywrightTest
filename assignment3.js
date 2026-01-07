let results = ["PASSED", "PASSED", "FAILED", "PASSED", "SKIPPED", "PASSED", "FAILED"];

let passedCount = 0;
let failedCount = 0;
let skippedCount = 0;

for (let i = 0; i < results.length; i++) {
    if(results[i] === "PASSED") {
        passedCount++;
    } else if (results[i]=== "FAILED") {
        failedCount++;
    } else if (results[i] === "SKIPPED") {
        skippedCount++
    }
}

console.log("Test Summary:");
console.log("  Total tests: " + results.length);
console.log("  Passed: " + passedCount + " (" + ((passedCount / results.length) * 100).toFixed(2) + "%)");
console.log("  Failed: " + failedCount + " (" + ((failedCount / results.length) * 100).toFixed(2) + "%)");
console.log("  Skipped: " + skippedCount + " (" + ((skippedCount / results.length) * 100).toFixed(2) + "%)");
console.log();


//console.log("=== FINDING HIGHEST AND LOWEST ===\n")