function checkCollegeEligibility() {
    let name = prompt("Enter student name:");
    let age = parseInt(prompt("Enter student age:"));
    let percentage = parseFloat(prompt("Enter marks percentage:"));

    if (age >= 18 && percentage >= 65) {
        console.log(name + " satisfies the core admission terms");
    } else {
        console.log(name + " does not meet the benchmark requirements");
    }
}
checkCollegeEligibility();