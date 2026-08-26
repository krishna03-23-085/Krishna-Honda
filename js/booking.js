/* =========================================
   TEST RIDE BOOKING
========================================= */

const bookingForm = document.getElementById("bookingForm");

if (bookingForm) {
  bookingForm.addEventListener("submit", (e) => {
    e.preventDefault();

    const booking = {
      name: name.value,
      phone: phone.value,
      email: email.value,
      vehicle: vehicleSelect.value,
      date: rideDate.value,
      time: rideTime.value,
      bookingTime: new Date().toLocaleString(),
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
}

/* =========================================
   HONDA SERVICE BOOKING
========================================= */

const serviceForm = document.getElementById("serviceForm");
const serviceVehicle = document.getElementById("serviceVehicle");

// Fill Service Vehicle dropdown using bikes.json
function populateServiceVehicles() {
  if (!serviceVehicle || typeof bikes === "undefined") return;

  serviceVehicle.innerHTML =
    `<option value="">Choose Your Honda Vehicle</option>`;

  bikes.forEach((bike) => {
    serviceVehicle.innerHTML += `
      <option value="${bike.name}">
        ${bike.name}
      </option>`;
  });
}

// Wait until bikes.json is loaded
document.addEventListener("DOMContentLoaded", () => {
  setTimeout(populateServiceVehicles, 500);
});

// Handle Service Booking
if (serviceForm) {
  serviceForm.addEventListener("submit", (e) => {
    e.preventDefault();

    const booking = {
      owner: ownerName.value,
      phone: servicePhone.value,
      vehicle: serviceVehicle.value,
      registration: registration.value.toUpperCase(),
      service: serviceType.value,
      date: serviceDate.value,
      time: serviceTime.value,
      pickup: pickup.checked,
      notes: serviceNotes.value,
      bookedOn: new Date().toLocaleString(),
    };

    let history =
      JSON.parse(localStorage.getItem("krishnaHondaService")) || [];

    history.push(booking);

    localStorage.setItem(
      "krishnaHondaService",
      JSON.stringify(history)
    );

    alert(`✅ Service Appointment Confirmed!

Vehicle: ${booking.vehicle}
Service: ${booking.service}
Date: ${booking.date}
Time: ${booking.time}
Pickup & Drop: ${booking.pickup ? "YES" : "NO"}

Thank you for choosing Krishna Honda.`);

    serviceForm.reset();
  });
}