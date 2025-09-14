const modal = document.getElementById("registrationModal");
const btn = document.getElementById("registerBtn");
const span = document.getElementsByClassName("close")[0];
const form = document.getElementById("registrationForm");
const successMessage = document.getElementById("successMessage");

// When the user clicks the button, open the modal
btn.onclick = function() {
    modal.style.display = "block";
}

// When the user clicks on (x), close the modal
span.onclick = function() {
    modal.style.display = "none";
    resetForm();
}

// When the user clicks anywhere outside the modal, close it
window.onclick = function(event) {
    if (event.target == modal) {
        modal.style.display = "none";
        resetForm();
    }
}

// Form submission handler
form.onsubmit = function(e) {
    e.preventDefault();
    
    // Get form values
    const username = document.getElementById("username").value;
    const contact = document.getElementById("contact").value;
    const address = document.getElementById("address").value;
    
    // Here you would typically send the data to a server
    // For this example, we'll just display a success message
    console.log("Registration submitted:", { username, contact, address });
    
    // Show success message
    form.style.display = "none";
    successMessage.style.display = "block";
    
    // Close the modal after 2 seconds
    setTimeout(function() {
        modal.style.display = "none";
        resetForm();
    }, 2000);
}

// Reset the form and UI
function resetForm() {
    form.reset();
    form.style.display = "block";
    successMessage.style.display = "none";
}
let counterElement = document.getElementById('counter');
let count = 0;
const target = 4000;
const duration = 3000; // Duration in milliseconds (3 seconds)
const increment = target / (duration / 16); // Increment value per frame (assuming 60fps)

function updateCounter() {
    if (count < target) {
        count += increment;
        counterElement.textContent = Math.round(count);
        requestAnimationFrame(updateCounter);
    } else {
        counterElement.textContent = target; // Ensure it ends exactly at 4000
    }
}

updateCounter();