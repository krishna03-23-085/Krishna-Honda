/* =========================================
   KRISHNA HONDA — BIKES MODULE (FINAL V7)
========================================= */

window.bikes = [];

const bikeContainer = document.getElementById("bike-container");
const filterButtons = document.querySelectorAll(".filter-btn");
const vehicleSelect = document.getElementById("vehicleSelect");

let currentCategory = "All";

/* =========================================
   LOAD BIKES FROM GOOGLE SHEET / JSON
========================================= */

async function loadBikes() {
    bikes = await fetchHondaDatabase();

    if (!bikes.length) {
        bikeContainer.innerHTML =
            "<p style='color:white'>Unable to load Honda vehicles.</p>";
        return;
    }

    displayBikes(bikes);

    populateVehicles?.();
    populateEMIVehicles?.();

    console.log(`✅ Loaded ${bikes.length} Honda vehicles.`);
}

/* =========================================
   DISPLAY VEHICLES
========================================= */


function displayBikes(list) {
  if (!bikeContainer) return;

  bikeContainer.innerHTML = "";

  list.forEach((bike) => {

    const variantsHTML = bike.variants
      .map((variant) => `
        <div class="variant-row">
          <span>${variant.name}</span>
          <strong>₹${variant.price.toLocaleString("en-IN")}</strong>
        </div>
      `)
      .join("");

    const colorHTML = bike.colors
      .map((color) => {
       let hex = "#555555";

const shade = color.toLowerCase();

if (shade.includes("red")) hex = "#c1121f";
if (shade.includes("blue")) hex = "#2563eb";
if (shade.includes("black")) hex = "#000000";
if (shade.includes("white")) hex = "#ffffff";
if (shade.includes("grey") || shade.includes("gray")) hex = "#808080";
if (shade.includes("silver")) hex = "#c0c0c0";
if (shade.includes("green")) hex = "#2e8b57";
if (shade.includes("yellow")) hex = "#facc15";

        return `<div class="color-dot"
                    style="background:${hex}"
                    title="${color}">
                </div>`;
      })
      .join("");

    const emi = Math.round((bike.price - 30000) / 36);

    const card = document.createElement("div");
    card.className = "bike-card";

    card.innerHTML = `
      <span class="bike-tag">${bike.badge}</span>

      <img src="${bike.image}"
           alt="${bike.name}"
           class="bike-image"
           loading="lazy">

      <div class="bike-content">

        <p class="bike-category">${bike.category}</p>

        <h2>${bike.name}</h2>

        <h3 class="starting-price">
          Starts from ₹${bike.price.toLocaleString("en-IN")}
        </h3>

        <div class="spec-grid">

          <div class="spec">
            <i class="ri-settings-3-fill"></i>
            <span>${bike.engine}</span>
          </div>

          <div class="spec">
            <i class="ri-speed-up-fill"></i>
            <span>${bike.mileage}</span>
          </div>

          <div class="spec">
            <i class="ri-gas-station-fill"></i>
            <span>${bike.tank}</span>
          </div>

          <div class="spec">
            <i class="ri-roadster-fill"></i>
            <span>${bike.topSpeed}</span>
          </div>

        </div>

        <div class="bike-colors">
          <span>Available Colors</span>

          <div class="color-list">
            ${colorHTML}
          </div>
        </div>

        <div class="variant-list">

          <h4>Available Variants</h4>

          ${variantsHTML}

        </div>

        <div class="emi-box">
          <p>EMI Starts From</p>
          <h3>₹${emi.toLocaleString("en-IN")} / month</h3>
        </div>

        <div class="bike-buttons">

          <button
            class="details-btn"
            data-bike="${bike.id}">
            View Variants
          </button>

          <button
            class="ride-btn"
            data-name="${bike.name}">
            Book Test Ride
          </button>

        </div>

      </div>
    `;

    bikeContainer.appendChild(card);

    card.querySelector(".details-btn").addEventListener("click", () => {
    openBikeModal(bike.id);
});
  });

  attachRideButtons();
}

/* =========================================
   TEST RIDE VEHICLE DROPDOWN
========================================= */

function populateVehicles() {
  if (!vehicleSelect) return;

  vehicleSelect.innerHTML =
    `<option value="">Choose Honda Vehicle</option>`;

  window.bikes.forEach((bike) => {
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

    filterButtons.forEach((btn) =>
      btn.classList.remove("active")
    );

    button.classList.add("active");

    currentCategory = button.dataset.category;

    if (currentCategory === "All") {
      displayBikes(window.bikes);
      return;
    }

    const filtered = window.bikes.filter((bike) => {
      return bike.category.toLowerCase() === currentCategory.toLowerCase();
    });

    displayBikes(filtered);
  });
});

/* =========================================
   BOOK TEST RIDE
========================================= */

function attachRideButtons() {

  document.querySelectorAll(".ride-btn").forEach((button) => {

    button.onclick = () => {

      if (vehicleSelect) {
        vehicleSelect.value = button.dataset.name;
      }

      document.getElementById("test-ride")?.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });

    };

  });

/* Modal Book Test Ride Button */

const modalBookBtn = modalBody.querySelector(".modal-book");

modalBookBtn.addEventListener("click", () => {

    if (vehicleSelect) {
        vehicleSelect.value = bike.name;
    }

    bikeModal.classList.remove("show");
    document.body.style.overflow = "auto";

    document.getElementById("test-ride")?.scrollIntoView({
        behavior: "smooth",
        block: "start"
    });

});

}


/* =========================================
   HONDA BIKE DETAILS MODAL
========================================= */

const bikeModal = document.getElementById("bikeModal");
const modalBody = document.getElementById("modalBody");
const closeBikeModal = document.getElementById("closeBikeModal");

function openBikeModal(bikeId) {

    const bike = bikes.find((item) => item.id == bikeId);

    if (!bike) return;

    const variantsHTML = bike.variants
        .map((variant) => `
            <div class="modal-variant-row">
                <span>${variant.name}</span>
                <strong>₹${variant.price.toLocaleString("en-IN")}</strong>
            </div>
        `)
        .join("");

    const colorsHTML = bike.colors
        .map((color) => `
            <div class="modal-color-chip">${color}</div>
        `)
        .join("");

    modalBody.innerHTML = `
        <div class="modal-grid">

            <div>
                <img
                    src="${bike.image}"
                    alt="${bike.name}"
                    class="modal-bike-image"
                >
            </div>

            <div>

                <p class="modal-category">${bike.category}</p>

                <h2 class="modal-title">${bike.name}</h2>

                <div class="modal-price">
                    ₹${bike.price.toLocaleString("en-IN")}
                </div>

                <div class="modal-specs">

                    <div class="modal-spec">
                        <small>Engine</small>
                        <strong>${bike.engine}</strong>
                    </div>

                    <div class="modal-spec">
                        <small>Power</small>
                        <strong>${bike.power}</strong>
                    </div>

                    <div class="modal-spec">
                        <small>Torque</small>
                        <strong>${bike.torque}</strong>
                    </div>

                    <div class="modal-spec">
                        <small>Mileage</small>
                        <strong>${bike.mileage}</strong>
                    </div>

                    <div class="modal-spec">
                        <small>Top Speed</small>
                        <strong>${bike.topSpeed}</strong>
                    </div>

                    <div class="modal-spec">
                        <small>Transmission</small>
                        <strong>${bike.transmission}</strong>
                    </div>

                    <div class="modal-spec">
                        <small>Fuel Tank / Battery</small>
                        <strong>${bike.tank}</strong>
                    </div>

                </div>

                <div class="modal-colors">

                    <h3>Available Colors</h3>

                    <div class="modal-color-list">
                        ${colorsHTML}
                    </div>

                </div>

                <div class="modal-variants">

                    <h3>Available Variants</h3>

                    ${variantsHTML}

                </div>

                <div class="modal-actions">

                    <button
                        class="modal-book"
                        data-name="${bike.name}">
                        Book Test Ride
                    </button>

                    <button class="modal-brochure">
                        Download Brochure
                    </button>

                </div>

            </div>

        </div>
    `;

    bikeModal.classList.add("show");

    document.body.style.overflow = "hidden";
}


/* =========================================
   CLOSE MODAL
========================================= */

closeBikeModal.addEventListener("click", () => {
    bikeModal.classList.remove("show");
    document.body.style.overflow = "auto";
});

bikeModal.addEventListener("click", (e) => {
    if (e.target === bikeModal) {
        bikeModal.classList.remove("show");
        document.body.style.overflow = "auto";
    }
});

/* =========================================
   START
========================================= */

document.addEventListener("DOMContentLoaded", loadBikes);