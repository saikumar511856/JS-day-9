function manageTrafficFine() {
    let signal = prompt("Enter light color (red/yellow/green):");
    let initialFine = parseFloat(prompt("Enter existing base fine amount:"));

    switch (signal.toLowerCase()) {
        case "red":
            console.log("Action: Stop instantly");
            console.log("Updated Fine: " + (initialFine + 1200));
            break;
        case "yellow":
            console.log("Action: Clear the intersection");
            console.log("Updated Fine: " + (initialFine + 600));
            break;
        case "green":
            console.log("Action: Proceed through");
            console.log("Updated Fine: " + initialFine);
            break;
        default:
            console.log("Signal mismatch detected");
    }
}
manageTrafficFine();