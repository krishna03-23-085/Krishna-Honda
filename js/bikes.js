/* =========================================
   KRISHNA HONDA — BIKES MODULE
========================================= */

// Global bike data
window.bikes = [];

const bikeContainer = document.getElementById("bike-container");
const filterButtons = document.querySelectorAll(".filter-btn");
const vehicleSelect = document.getElementById("vehicleSelect");

let currentCategory = "All";

/* =========================================
   LOAD BIKE DATA
========================================= */

async function loadBikes() {

    try {

        const response = await fetch("data/bikes.json");

        if (!response.ok) throw new Error("bikes.json not found");

        window.bikes = await response.json();

        displayBikes(window.bikes);

        populateVehicles();

        if (typeof populateEMIVehicles === "function") {
            populateEMIVehicles();
        }

        console.log("Honda Bikes Loaded:", window.bikes.length);

    }

    catch (err) {

        console.error(err);

        if (bikeContainer) {
            bikeContainer.innerHTML =
                "<p style='color:white'>Unable to load bikes.</p>";
        }

    }

}

/* =========================================
   DISPLAY BIKES
========================================= */

function displayBikes(list){

    if(!bikeContainer) return;

    bikeContainer.innerHTML="";

    list.forEach((bike)=>{

        const card=document.createElement("div");

        card.className="bike-card reveal";

        card.innerHTML=`

        <span class="bike-badge">${bike.badge}</span>

        <div class="bike-image">
            <img src="${bike.image}" alt="${bike.name}" loading="lazy">
        </div>

        <div class="bike-info">

            <p class="bike-category">${bike.category}</p>

            <h3>${bike.name}</h3>

            <h4>₹ ${bike.price.toLocaleString("en-IN")}</h4>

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

                <button class="details-btn">
                    View Details
                </button>

                <button
                    class="ride-btn"
                    data-name="${bike.name}">
                    Book Test Ride
                </button>

            </div>

        </div>`;

        bikeContainer.appendChild(card);

    });

    attachRideButtons();

}

/* =========================================
   TEST RIDE VEHICLES
========================================= */

function populateVehicles(){

    if(!vehicleSelect) return;

    vehicleSelect.innerHTML=
        `<option value="">Choose Honda Vehicle</option>`;

    window.bikes.forEach((bike)=>{

        vehicleSelect.innerHTML += `
        <option value="${bike.name}">
            ${bike.name}
        </option>`;

    });

}

/* =========================================
   FILTERS
========================================= */

filterButtons.forEach((button)=>{

    button.addEventListener("click",()=>{

        filterButtons.forEach((btn)=>
            btn.classList.remove("active")
        );

        button.classList.add("active");

        currentCategory=button.dataset.category;

        if(currentCategory==="All"){

            displayBikes(window.bikes);

        }

        else{

            displayBikes(

                window.bikes.filter(
                    bike=>bike.category===currentCategory
                )

            );

        }

    });

});

/* =========================================
   BOOK TEST RIDE
========================================= */

function attachRideButtons(){

    document.querySelectorAll(".ride-btn").forEach((button)=>{

        button.addEventListener("click",()=>{

            if(vehicleSelect){

                vehicleSelect.value=button.dataset.name;

            }

            document
                .getElementById("test-ride")
                ?.scrollIntoView({
                    behavior:"smooth"
                });

        });

    });

}

/* =========================================
   START
========================================= */

document.addEventListener("DOMContentLoaded", loadBikes);