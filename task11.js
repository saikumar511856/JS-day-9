function findBirthdayDetails() {
    let dobInput = prompt("Enter DOB (YYYY-MM-DD):");
    let dob = new Date(dobInput);

    let days = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

    console.log("Day value: " + dob.getDate());
    console.log("Month value: " + (dob.getMonth() + 1));
    console.log("Year value: " + dob.getFullYear());
    console.log("Weekday string: " + days[dob.getDay()]);
}
findBirthdayDetails();