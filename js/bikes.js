const bikeContainer = document.getElementById("bike-container");
const filterButtons = document.querySelectorAll(".filter-btn");

let bikes = [];
let currentCategory = "All";

// Fetch bikes from JSON
async function loadBikes() {
    try {
        const response = await fetch("data/bikes.json");
        bikes = await response.json();
        displayBikes(bikes);
    } catch (error) {
        bikeContainer.innerHTML =
            "<p style='color:white'>Unable to load bikes.</p>";
        console.error(error);
    }
}

// Display Bikes
function displayBikes(list) {

    bikeContainer.innerHTML = "";

    list.forEach((bike) => {

        const card = document.createElement("div");
        card.className = "bike-card reveal";

        card.innerHTML = `
            <span class="bike-badge">${bike.badge}</span>

            <div class="bike-image">
                <img src="${bike.image}" alt="${bike.name}">
            </div>

            <div class="bike-info">

                <h3>${bike.name}</h3>

                <h4>₹ ${bike.price.toLocaleString("en-IN")}</h4>

                <div class="bike-specs">

                    <span><i class="ri-settings-3-fill"></i> ${bike.engine}</span>

                    <span><i class="ri-speed-up-fill"></i> ${bike.mileage}</span>

                </div>

                <div class="bike-buttons">

                    <button class="details-btn">View Details</button>

                    <button class="ride-btn">Book Test Ride</button>

                </div>

            </div>
        `;

        bikeContainer.appendChild(card);
    });

}

// Filter Bikes
filterButtons.forEach((button) => {

    button.addEventListener("click", () => {

        filterButtons.forEach((btn) =>
            btn.classList.remove("active")
        );

        button.classList.add("active");

        currentCategory = button.dataset.category;

        if (currentCategory === "All") {
            displayBikes(bikes);
        } else {
            displayBikes(
                bikes.filter(
                    (bike) => bike.category === currentCategory
                )
            );
        }

    });

});

// Load on page start
loadBikes();
