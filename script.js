// Global variable to track current slide
var currentSlide = 1;
var totalSlides = 5;

// Show the login page when user clicks the button
function showLogin() {
    // Hide home page
    document.getElementById("homePage").style.display = "none";
    
    // Show login page
    document.getElementById("loginPage").style.display = "block";
}

// Go back to home page
function goHome() {
    // Show home page
    document.getElementById("homePage").style.display = "block";
    
    // Hide login page
    document.getElementById("loginPage").style.display = "none";
    
    // Clear the form
    document.getElementById("emailInput").value = "";
    document.getElementById("passwordInput").value = "";
}

// Check login information
function doLogin() {
    // Get the email and password values
    var email = document.getElementById("emailInput").value;
    var password = document.getElementById("passwordInput").value;
    var remember = document.getElementById("rememberBox").checked;
    
    // Check if email is empty
    if (email == "") {
        alert("Please enter your email");
        return;
    }
    
    // Check if password is empty
    if (password == "") {
        alert("Please enter your password");
        return;
    }
    
    // Check if password is correct
    if (password != "mahak") {
        alert("Wrong password! Password is: mahak");
        return;
    }
    
    // If remember me is checked, save the email
    if (remember == true) {
        localStorage.setItem("savedEmail", email);
    }
    
    // Welcome message
    alert("Welcome " + email + "! Enjoy reading the book!");
    
    // Hide login page and show book slides
    document.getElementById("loginPage").style.display = "none";
    document.getElementById("bookSlides").style.display = "flex";
    
    // Show first slide
    currentSlide = 1;
    showSlide(currentSlide);
}

// Show a specific slide
function showSlide(n) {
    // Hide all slides
    var slides = document.querySelectorAll(".slide");
    for (var i = 0; i < slides.length; i++) {
        slides[i].style.display = "none";
    }
    
    // Show current slide
    var currentSlideElement = document.getElementById("slide" + n);
    if (currentSlideElement) {
        currentSlideElement.style.display = "block";
    }
    
    // Update page number
    document.getElementById("currentPage").textContent = n;
    
    // Disable/enable buttons
    if (n == 1) {
        document.getElementById("prevBtn").disabled = true;
    } else {
        document.getElementById("prevBtn").disabled = false;
    }
    
    if (n == totalSlides) {
        document.getElementById("nextBtn").disabled = true;
    } else {
        document.getElementById("nextBtn").disabled = false;
    }
}

// Go to next slide
function nextSlide() {
    if (currentSlide < totalSlides) {
        currentSlide++;
        showSlide(currentSlide);
    }
}

// Go to previous slide
function previousSlide() {
    if (currentSlide > 1) {
        currentSlide--;
        showSlide(currentSlide);
    }
}

// Logout function
function logout() {
    // Hide book slides
    document.getElementById("bookSlides").style.display = "none";
    
    // Show home page
    document.getElementById("homePage").style.display = "block";
    
    // Clear inputs
    document.getElementById("emailInput").value = "";
    document.getElementById("passwordInput").value = "";
    
    alert("You have been logged out. Goodbye!");
}

// When page loads, check if there's a saved email
window.onload = function() {
    var savedEmail = localStorage.getItem("savedEmail");
    
    // If there is a saved email, put it in the email box
    if (savedEmail != null) {
        document.getElementById("emailInput").value = savedEmail;
        document.getElementById("rememberBox").checked = true;
    }
};
