
let amount = document.getElementById("amount");
let fromCurrency = document.getElementById("fromCurrency");
let toCurrency = document.getElementById("toCurrency");
let button = document.getElementById("convert");
let result = document.getElementById("result");

button.addEventListener("click", async function() {

    let value = Number(amount.value);
    let from = fromCurrency.value;
    let to = toCurrency.value;

    if (amount.value === "" || value <= 0) {
        result.innerText = "Please enter a valid amount";
        return;
    }

    try {

        let response = await fetch(
            `https://open.er-api.com/v6/latest/${from}`
        );

        let data = await response.json();

        if (data.result !== "success") {
            throw new Error("API request failed");
        }

        let rate = data.rates[to];

        if (!rate) {
            throw new Error("Currency not supported");
        }

        let convertedAmount = value * rate;

        result.innerText =
            value + " " + from + " = " +
            convertedAmount.toFixed(2) + " " + to;

    }
    catch (error) {

        result.innerText = "Something went wrong. Try again.";

        console.log(error);

    }

});
