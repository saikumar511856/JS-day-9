function validateLogin() {
    let username = prompt("Create username:");
    let password = prompt("Create password:");
    let email = prompt("Enter email address:");

    let validUser = !username.includes(" ");
    let validPass = password.length >= 10;
    let validEmail = email.includes("@");

    if (validUser && validPass && validEmail) {
        console.log("Account setup completed");
    } else {
        console.log("Input rules violated");
    }
}
validateLogin();