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

/* =========================================
   BOOKING DASHBOARD
========================================= */

const rideHistory = document.getElementById("ride-history");
const serviceHistory = document.getElementById("service-history");

// Load dashboard
function loadDashboard(){

    loadRideHistory();
    loadServiceHistory();

}

// ---------- TEST RIDE HISTORY ----------

function loadRideHistory(){

    if(!rideHistory) return;

    const bookings =
        JSON.parse(localStorage.getItem("krishnaHondaBookings")) || [];

    rideHistory.innerHTML = "";

    if(bookings.length === 0){

        rideHistory.innerHTML =
            '<p class="empty-booking">No Test Ride Bookings Yet.</p>';

        return;
    }

    bookings.forEach((booking,index)=>{

        rideHistory.innerHTML +=
        `<div class="booking-card">

            <h4>${booking.vehicle}</h4>

            <p><strong>Name:</strong> ${booking.name}</p>

            <p><strong>Date:</strong> ${booking.date}</p>

            <p><strong>Time:</strong> ${booking.time}</p>

            <span class="status">Scheduled</span>

            <button
                class="delete-booking"
                onclick="deleteRideBooking(${index})">

                Cancel Booking

            </button>

        </div>`;

    });

}

// ---------- SERVICE HISTORY ----------

function loadServiceHistory(){

    if(!serviceHistory) return;

    const history =
        JSON.parse(localStorage.getItem("krishnaHondaService")) || [];

    serviceHistory.innerHTML = "";

    if(history.length === 0){

        serviceHistory.innerHTML =
            '<p class="empty-booking">No Service Appointments Yet.</p>';

        return;
    }

    history.forEach((booking,index)=>{

        serviceHistory.innerHTML +=
        `<div class="booking-card">

            <h4>${booking.vehicle}</h4>

            <p><strong>Owner:</strong> ${booking.owner}</p>

            <p><strong>Registration:</strong> ${booking.registration}</p>

            <p><strong>Service:</strong> ${booking.service}</p>

            <p><strong>Date:</strong> ${booking.date}</p>

            <span class="status">Scheduled</span>

            <button
                class="delete-booking"
                onclick="deleteServiceBooking(${index})">

                Cancel Appointment

            </button>

        </div>`;

    });

}

// ---------- DELETE FUNCTIONS ----------

function deleteRideBooking(index){

    const bookings =
        JSON.parse(localStorage.getItem("krishnaHondaBookings")) || [];

    bookings.splice(index,1);

    localStorage.setItem(
        "krishnaHondaBookings",
        JSON.stringify(bookings)
    );

    loadRideHistory();

}

function deleteServiceBooking(index){

    const history =
        JSON.parse(localStorage.getItem("krishnaHondaService")) || [];

    history.splice(index,1);

    localStorage.setItem(
        "krishnaHondaService",
        JSON.stringify(history)
    );

    loadServiceHistory();

}

document.addEventListener("DOMContentLoaded",()=>{

    setTimeout(loadDashboard,600);

});