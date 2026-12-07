function validateLogin() {

    let email = document.getElementById("email").value;
    let password = document.getElementById("password").value;

    let valid = true;

    // Email validation
    if (!email.includes("@")) {
        document.getElementById("emailError").textContent = "Invalid email";
        valid = false;
    }

    // Password validation
    if (password.length < 6) {
        document.getElementById("passwordError").textContent =
            "Min 6 characters";
        valid = false;
    }

    if (valid) {
        alert("Login successful");
    }

    return false;
}


// Show / Hide password
function togglePassword() {

    let pass = document.getElementById("password");

    pass.type = pass.type === "password"
        ? "text"
        : "password";
}


// Show OTP section
function showOTP() {

    document.querySelector(".otp-box").classList.remove("hidden");

}


// Verify OTP
function verifyOTP() {

    let otp = document.getElementById("otp").value;

    if (otp === "123456") {
        alert("OTP verified");
    } else {
        alert("Invalid OTP");
    }
}


// Dark / Light theme
function toggleTheme() {

    document.body.classList.toggle("dark");

}