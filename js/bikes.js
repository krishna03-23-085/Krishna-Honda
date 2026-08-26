/* =========================================
   KRISHNA HONDA — Featured Bikes Module
========================================= */

// DOM Elements
const bikeContainer = document.getElementById("bike-container");
const filterButtons = document.querySelectorAll(".filter-btn");
const vehicleSelect = document.getElementById("vehicleSelect");

// Global Data
let bikes = [];
let currentCategory = "All";

/* =========================================
   LOAD BIKES FROM JSON
========================================= */

async function loadBikes() {
  try {
    const response = await fetch("data/bikes.json");

    if (!response.ok) {
      throw new Error("Unable to fetch bikes.json");
    }

    bikes = await response.json();

    displayBikes(bikes);
    populateVehicles();

    console.log(`✅ Loaded ${bikes.length} Honda vehicles.`);
  } catch (error) {
    console.error("❌ Error loading bikes:", error);

    if (bikeContainer) {
      bikeContainer.innerHTML = `
        <div class="load-error">
          <h3>Unable to Load Bikes</h3>
          <p>Please refresh the page or try again later.</p>
        </div>
      `;
    }
  }
}

/* =========================================
   DISPLAY BIKE CARDS
========================================= */

function displayBikes(list) {
  if (!bikeContainer) return;

  bikeContainer.innerHTML = "";

  list.forEach((bike) => {
    const card = document.createElement("div");
    card.className = "bike-card reveal";

    card.innerHTML = `
      <span class="bike-badge">${bike.badge}</span>

      <div class="bike-image">
        <img
          src="${bike.image}"
          alt="${bike.name}"
          loading="lazy"
          onerror="this.src='images/bikes/placeholder-bike.png';"
        >
      </div>

      <div class="bike-info">

        <p class="bike-category">${bike.category}</p>

        <h3>${bike.name}</h3>

        <h4>₹${bike.price.toLocaleString("en-IN")}</h4>

        <div class="bike-specs">

          <span>
            <i class="ri-settings-3-fill"></i>
            ${bike.engine}
          </span>

          <span>
            <i class="ri-speed-up-fill"></i>
            ${bike.mileage}
          </span>

        </div>

        <div class="bike-buttons">

          <button class="details-btn" data-id="${bike.id}">
            View Details
          </button>

          <button class="ride-btn" data-name="${bike.name}">
            Book Test Ride
          </button>

        </div>

      </div>
    `;

    bikeContainer.appendChild(card);
  });

  attachRideButtons();
}

/* =========================================
   POPULATE TEST RIDE DROPDOWN
========================================= */

function populateVehicles() {
  if (!vehicleSelect) return;

  vehicleSelect.innerHTML =
    `<option value="">Choose Honda Vehicle</option>`;

  bikes.forEach((bike) => {
    vehicleSelect.innerHTML += `
      <option value="${bike.name}">
        ${bike.name}
      </option>
    `;
  });
}

/* =========================================
   CATEGORY FILTERS
========================================= */

filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    // Active Button
    filterButtons.forEach((btn) =>
      btn.classList.remove("active")
    );

    button.classList.add("active");

    currentCategory = button.dataset.category;

    if (currentCategory === "All") {
      displayBikes(bikes);
    } else {
      const filtered = bikes.filter(
        (bike) => bike.category === currentCategory
      );

      displayBikes(filtered);
    }
  });
});

/* =========================================
   BOOK TEST RIDE BUTTON
========================================= */

function attachRideButtons() {
  const rideButtons = document.querySelectorAll(".ride-btn");

  rideButtons.forEach((button) => {
    button.addEventListener("click", () => {
      const bikeName = button.dataset.name;

      // Auto-select bike in Test Ride form
      if (vehicleSelect) {
        vehicleSelect.value = bikeName;
      }

      // Smooth scroll to booking section
      const bookingSection = document.getElementById("test-ride");

      if (bookingSection) {
        bookingSection.scrollIntoView({
          behavior: "smooth",
          block: "start",
        });
      }
    });
  });
}

/* =========================================
   START MODULE
========================================= */

document.addEventListener("DOMContentLoaded", loadBikes);