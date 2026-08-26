const offersGrid = document.getElementById("offers-grid");

async function loadOffers(){

    const response = await fetch("data/offers.json");
    const offers = await response.json();

    offersGrid.innerHTML = "";

    offers.forEach((offer)=>{

        offersGrid.innerHTML += `
        <div class="offer-card">

            <span class="offer-type">${offer.type}</span>

            <h3>${offer.title}</h3>

            <p><strong>${offer.vehicle}</strong></p>

            <p>${offer.description}</p>

        </div>`;
    });

}

loadOffers();