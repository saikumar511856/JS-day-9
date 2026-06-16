function manageTheaterBooking() {
    let bookedSeats = ["F12", "F13", "E10"];
    let targetSeat = prompt("Enter seat number to book:");

    let isAvailable = !bookedSeats.includes(targetSeat);

    if (isAvailable) {
        bookedSeats.push(targetSeat);
        console.log("Seat confirmed");
    } else {
        console.log("Seat is blocked");
    }

    for (let i = 0; i < bookedSeats.length; i++) {
        console.log("Reserved: " + bookedSeats[i]);
    }
}
manageTheaterBooking();