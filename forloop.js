let results = ["PASSED", "PASSED", "FAILED", "PASSED", "SKIPPED", "PASSED", "FAILED"];
let passedcount = 0;
let failedcount = 0;
let skippedcount = 0;
for(let i=0;i<results.length;i++)
{
if (results[i]=== "PASSED")
    {
        passedcount++;
    }
else if (results[i] ==="FAILED")
  {
    failedcount++;

  }  
else if (results[i] ==="SKIPPED")
{
    skippedcount++;
}

}
console.log("  Pass Rate: " + ((passCount / statuses.length) * 100).toFixed(1) + "%");
console.log(skippedcount);
