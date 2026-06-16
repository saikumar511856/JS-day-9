let accountBalance = 8500;

function deposit(amount) {
    accountBalance += amount;
    return accountBalance;
}

function withdraw(amount) {
    if (amount <= accountBalance) {
        accountBalance -= amount;
    } else {
        console.log("Transaction denied: Low funds");
    }
    return accountBalance;
}

function checkBalance() {
    return accountBalance;
}

function operateBank() {
    let action = prompt("Type operation (deposit/withdraw/balance):");
    if (action === "deposit") {
        let val = parseFloat(prompt("Enter amount to deposit:"));
        console.log(deposit(val));
    } else if (action === "withdraw") {
        let val = parseFloat(prompt("Enter amount to withdraw:"));
        console.log(withdraw(val));
    } else {
        console.log(checkBalance());
    }
}
operateBank();