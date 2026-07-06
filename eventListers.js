// Event Listener: Add to Cart Button
document.querySelectorAll(".add-to-cart").forEach((button) => {
    button.addEventListener("click", (event) => {
        const item = event.target.dataset.item; // Get item info from button data
        console.log(`Adding ${item} to cart.`);
        updateCart(item); // Custom function to handle cart update
    });
});

// Event Listener: Change Quantity
document.querySelector("#cart").addEventListener("change", (event) => {
    if (event.target.classList.contains("item-quantity")) {
        const itemId = event.target.dataset.itemId;
        const newQuantity = event.target.value;
        console.log(`Updating quantity of item ${itemId} to ${newQuantity}.`);
        updateTotalPrice(); // Custom function to recalculate total
    }
});

// Event Listener: Submit Checkout Form
document.querySelector("#checkout-form").addEventListener("submit", (event) => {
    event.preventDefault(); // Prevent default form submission behavior
    console.log("Validating checkout form...");
    if (validateForm()) {
        processOrder(); // Custom function to finalize the order
        console.log("Order successfully processed.");
    } else {
        console.log("Form validation failed. Please correct errors.");
    }
});