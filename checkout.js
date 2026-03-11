const QUERY = window.location.search;
const PARAMS = new URLSearchParams(QUERY);

function processData() {

    let username = PARAMS.get("username");
    let ordersOfPasta = PARAMS.get("ordersOfPasta");
    let ordersOfSoap = PARAMS.get("ordersOfSoap");
    let payment = PARAMS.get("payment");

    let pastaPrice = 30;
    let soapPrice = 25;

    document.getElementById("greetings").innerText = `Hello, ${username} !`;
    document.getElementById("ordersOfPasta").innerText = `The amount of pasta that you ordered is: ${ordersOfPasta}`;
    document.getElementById("ordersOfSoap").innerText = `The amount of soap that you ordered is: ${ordersOfSoap}`;

    let totalCost = (ordersOfPasta * pastaPrice) + (ordersOfSoap * soapPrice);
    let change = payment - totalCost;
    if (payment < totalCost) {
        document.getElementById("totalCost").innerText = `Your total cost is ${totalCost}`;
        document.getElementById("change").innerText = `Your payment is shorter than the total cost, Please try again`;
    } else {
        document.getElementById("totalCost").innerText = `Your total cost is: ${totalCost}`;
        document.getElementById("change").innerText = `Your change is: ${change}`;
    }

}