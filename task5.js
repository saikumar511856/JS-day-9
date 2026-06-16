function evaluateStudents() {
    let students = [
        { name: "Sai", mark: 88 },
        { name: "Pavan", mark: 42 },
        { name: "Venki", mark: 76 }
    ];

    let passed = students.filter(s => s.mark >= 55);
    console.log(passed);

    let failed = students.filter(s => s.mark < 55);
    console.log(failed);

    let grades = students.map(s => {
        return {
            name: s.name,
            grade: s.mark >= 85 ? "Distinction" : s.mark >= 55 ? "Pass" : "Fail"
        };
    });
    console.log(grades);
}
evaluateStudents();