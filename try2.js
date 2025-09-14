
//this is 0 to 4000 happy customer code js
let number = 0;
const limit = 4000;
const interval = 200; // Adjust this value for speed

const intervalId = setInterval(() => {
    if (number <= limit) {
        document.getElementById("display").innerText = number;
        number++;
    } else {
        clearInterval(intervalId);
    }
},0); // Adjust this value for interval time (in milliseconds)



// this is register fom code js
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