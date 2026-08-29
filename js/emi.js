/* =========================================
   KRISHNA HONDA EMI CALCULATOR
========================================= */

const emiVehicle=document.getElementById("emiVehicle");
const bikePrice=document.getElementById("bikePrice");

const downPayment=document.getElementById("downPayment");
const interestRate=document.getElementById("interestRate");
const loanTenure=document.getElementById("loanTenure");

const downPaymentValue=document.getElementById("downPaymentValue");
const interestRateValue=document.getElementById("interestRateValue");
const loanTenureValue=document.getElementById("loanTenureValue");

const monthlyEMI=document.getElementById("monthlyEMI");
const loanAmount=document.getElementById("loanAmount");
const interestAmount=document.getElementById("interestAmount");
const totalAmount=document.getElementById("totalAmount");

const calculateBtn=document.getElementById("calculateEmi");

/* =========================================
   POPULATE VEHICLES
========================================= */

function populateEMIVehicles(){

    if(!emiVehicle) return;

    emiVehicle.innerHTML=
        `<option value="">Choose Honda Vehicle</option>`;

    window.bikes.forEach((bike)=>{

        const option=document.createElement("option");

        option.value=bike.name;
        option.textContent=bike.name;

        emiVehicle.appendChild(option);

    });

}

/* =========================================
   LIVE SLIDER VALUES
========================================= */

downPayment.addEventListener("input",()=>{

    downPaymentValue.textContent=
        Number(downPayment.value).toLocaleString("en-IN");

});

interestRate.addEventListener("input",()=>{

    interestRateValue.textContent=interestRate.value;

});

loanTenure.addEventListener("input",()=>{

    loanTenureValue.textContent=loanTenure.value;

});

/* =========================================
   VEHICLE CHANGE
========================================= */

emiVehicle.addEventListener("change",()=>{

    const bike=window.bikes.find(
        bike=>bike.name===emiVehicle.value
    );

    if(!bike){

        bikePrice.value="";
        return;

    }

    bikePrice.value=
        `₹ ${bike.price.toLocaleString("en-IN")}`;

});

/* =========================================
   CALCULATE EMI
========================================= */

calculateBtn.addEventListener("click",()=>{

    const bike=window.bikes.find(
        bike=>bike.name===emiVehicle.value
    );

    if(!bike){

        alert("Please select a Honda vehicle.");
        return;

    }

    const principal=
        bike.price-Number(downPayment.value);

    const months=Number(loanTenure.value);

    const rate=Number(interestRate.value)/1200;

    const emi=
        principal*rate*Math.pow(1+rate,months)/
        (Math.pow(1+rate,months)-1);

    const total=Math.round(emi*months);

    const interest=Math.round(total-principal);

    monthlyEMI.textContent=
        Math.round(emi).toLocaleString("en-IN");

    loanAmount.textContent=
        principal.toLocaleString("en-IN");

    interestAmount.textContent=
        interest.toLocaleString("en-IN");

    totalAmount.textContent=
        total.toLocaleString("en-IN");

});