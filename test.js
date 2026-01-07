let statuses = ["PASSED", "PASSED", "FAILED", "PASSED", "SKIPPED", "PASSED"];

console.log("Processing " + statuses.length + " test results:\n");

let passCount = 0;
let failCount = 0;
let skipCount = 0;

// Using for...of - no index needed!
for (let status of statuses) {
    if (status === "PASSED") {
        passCount++;
    } else if (status === "FAILED") {
        failCount++;
    } else if (status === "SKIPPED") {
        skipCount++;
    }
}

console.log("Summary:");
console.log("  Total: " + statuses.length);
console.log("  Passed: " + passCount);
console.log("  Failed: " + failCount);
console.log("  Skipped: " + skipCount);
console.log("  Pass Rate: " + ((passCount / statuses.length) * 100).toFixed(1) + "%");
console.log();