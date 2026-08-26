const bookingForm = document.getElementById("bookingForm");

bookingForm.addEventListener("submit",(e)=>{

    e.preventDefault();

    const booking = {
        name: name.value,
        phone: phone.value,
        email: email.value,
        vehicle: vehicleSelect.value,
        date: rideDate.value,
        time: rideTime.value,
        bookingTime: new Date().toLocaleString()
    };

    let bookings =
        JSON.parse(localStorage.getItem("krishnaHondaBookings")) || [];

    bookings.push(booking);

    localStorage.setItem(
        "krishnaHondaBookings",
        JSON.stringify(bookings)
    );

    alert(`✅ Test Ride Booked Successfully!

Vehicle: ${booking.vehicle}
Date: ${booking.date}
Time: ${booking.time}

We'll contact you shortly.`);

    bookingForm.reset();

});