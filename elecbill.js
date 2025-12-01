function calculateBill() {
    let units = parseInt(document.getElementById("units").value);
    let total = 0;
    if (units <= 100) {
        total = units * 5;
    } else if (units <= 200) {
        total = (100 * 5) + (units - 100) * 7;
    } else {
        total = (100 * 5) + (100 * 7) + (units - 200) * 10;
    }

    document.getElementById("result").innerHTML =
        "Total Electricity Bill: ₹ " + total.toFixed(2);
}