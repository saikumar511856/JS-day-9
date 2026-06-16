function manageGroupList() {
    let members = ["Sai", "Pavan", "Venki"];

    let newMember = prompt("Enter name to append:");
    members.push(newMember);

    let priorityMember = prompt("Enter name to prepend:");
    members.unshift(priorityMember);

    let insertIndex = parseInt(prompt("Enter raw placement index:"));
    let guestName = prompt("Enter target name:");
    members.splice(insertIndex, 0, guestName);
    console.log(members);

    members.pop();
    members.shift();
    console.log(members);
}
manageGroupList();