function manageSalaries() {
    let employees = [
        { id: 45, name: "Sai", salary: 32000 },
        { id: 72, name: "Pavan", salary: 58000 },
        { id: 19, name: "Venki", salary: 89000 }
    ];

    let highEarners = employees.filter(emp => emp.salary > 45000);
    console.log(highEarners);

    let firstPremium = employees.find(emp => emp.salary > 70000);
    console.log(firstPremium);

    let totalExpense = employees.reduce((sum, emp) => sum + emp.salary, 0);
    console.log(totalExpense);

    let employeeNames = employees.map(emp => emp.name);
    console.log(employeeNames);
}
manageSalaries();