function runHospitalSystem() {
    let patients = [
        { id: 401, name: "Sai", condition: "Stable" },
        { id: 402, name: "Pavan", condition: "Critical" },
        { id: 403, name: "Venki", condition: "Observation" }
    ];

    let searchId = parseInt(prompt("Search patient profile by ID:"));

    let criticals = patients.filter(p => p.condition === "Critical");
    console.log(criticals);

    let match = patients.find(p => p.id === searchId);
    console.log(match);

    console.log("Total managed records: " + patients.length);
}
runHospitalSystem();