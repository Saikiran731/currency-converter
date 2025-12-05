const BASE_URL ="https://api.exchangerate-api.com/v4/latest/";

const dropdowns = document.querySelectorAll(".dropdown select");
const btn = document.querySelector("form button");
const Msg = document.querySelector(".msg");

const fromCurr = document.querySelector(".from select");
const toCurr = document.querySelector(".To select");

for (let select of dropdowns) {
    for (currCode in countryList) {
        let newOpt = document.createElement("option");
        newOpt.innerText = currCode;
        newOpt.value = currCode;

        if (select.name === "from" && currCode === "USD") {
            newOpt.selected = "selected";
        } else if (select.name === "to" && currCode === "INR") {
            newOpt.selected = "selected";
        }

        select.append(newOpt);
    }

    select.addEventListener("change", (evt) => {
        updateFlag(evt.target);
    });
}

const updateFlag = (element) => {
    let currCode = element.value;
    let countryCode = countryList[currCode];
    let newSrc = `https://flagsapi.com/${countryCode}/flat/64.png`;
    let img = element.parentElement.querySelector("img");
    img.src = newSrc;
};

btn.addEventListener("click", async (evt) => {
    evt.preventDefault();

    let amount = document.querySelector(".amount input");
    let amtVal = amount.value;

    if (amtVal === "" || amtVal < 1) {
        amtVal = 1;
        amount.value = "1";
    }

    // NEW WORKING URL
    const URL = `${BASE_URL}${fromCurr.value}`;

    let response = await fetch(URL);

    if (!response.ok) {
        Msg.innerText = "Error fetching exchange rate!";
        return;
    }

    let data = await response.json();

    // Read TO rate
    let rate = data.rates[toCurr.value];
    let finalAmount = (amtVal * rate).toFixed(2);

    Msg.innerText = `${amtVal} ${fromCurr.value} = ${finalAmount} ${toCurr.value}`;
});
