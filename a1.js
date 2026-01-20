/* initial data:
 let totalCost = 0;
 tasks:
 1.add 500 to total cost
 2.add 1200 to total cost
 3.apply a 200 discount
 4.add 18% GST
 5.print the final amount
*/

let totalCost = 0;

function increaseAmount(value) {
    totalCost += value;
    return totalCost;
}

function deductDiscount(discount) {
    if (discount === 0)
        return totalCost;
    totalCost -= discount;
    return totalCost;
}

function addTax(taxRate) {
    let taxValue = (totalCost * taxRate) / 100;
    totalCost += taxValue;
    return totalCost;
}

increaseAmount(500);
increaseAmount(1200);
deductDiscount(200);
addTax(18);

console.log("Final Amount is:", totalCost);