// Select the dodger element for manipulation
const dodger = document.getElementById("dodger");

// Set the initial position of the dodger
dodger.style.left = "170px";

// Function to move the dodger left
function moveDodgerLeft() {
    const leftNumbers = dodger.style.left.replace("px", "");
    const left = parseInt(leftNumbers, 10);

    if (left > 0) { // Prevent moving off-screen
        dodger.style.left = `${left - 10}px`;
    }
}

// Function to move the dodger right
function moveDodgerRight() {
    const leftNumbers = dodger.style.left.replace("px", "");
    const left = parseInt(leftNumbers, 10);

    if (left < 340) { // Prevent moving off-screen
        dodger.style.left = `${left + 10}px`;
    }
}

// Attach event listener to respond to key presses
document.addEventListener("keydown", function (event) {
    if (event.key === "ArrowLeft") {
        moveDodgerLeft();
    } else if (event.key === "ArrowRight") {
        moveDodgerRight();
    }
});

// Prevent arrow keys from scrolling the page
window.addEventListener("keydown", function (e) {
    if (["ArrowUp", "ArrowDown", "ArrowLeft", "ArrowRight"].indexOf(e.key) > -1) {
        e.preventDefault();
    }
});