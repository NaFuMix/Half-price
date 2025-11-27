function displayPrice(price) {
    value = price.value;
    priceInput = parseFloat(value);
    if (Number.isNaN(priceInput) || priceInput < 0.25) {
        container.innerHTML = "<h2>Please enter a valid positive number.</h2>";
        return;

    } else {
        buttonST.style.display = "none";
        input.style.cursor = "default";
        input.readOnly = true;
        
        const pricehalf = priceInput / 2;
        const pricepay = priceInput - pricehalf;
        
        
        const container = document.getElementById("container");
        container.className = "container-result";
        container.innerHTML = `
        <h2>Your price is <span style="color:dodgerblue; font-weight: bold;">${priceInput.toFixed(2)}</span> bath</h2>
        <h2>Price reduced <span style="color:red; font-weight: bold;">-${pricehalf.toFixed(2)}</span> bath</h2>
        <hr>
        <h2>You pay <span style="color:green; font-weight: bold;">${pricepay.toFixed(2)}</span> bath</h2>
        <img src="Qrcode.JPG" style="width:200px; border: 1px solid black;">
    `;
        const button = document.createElement("button")
        button.className = "reset-button";
        button.textContent = "Reset";
        button.onclick = function () {
            container.innerHTML = "";
            price.value = "";
            buttonST.style.display = "inline-block";
            input.style.cursor = "text";
            input.readOnly = false;
        };
        container.appendChild(button);
    }
}

const buttonST = document.getElementById("submit");
const input = document.getElementById("price");
buttonST.addEventListener("click", function () {
    displayPrice(document.getElementById("price"));
});