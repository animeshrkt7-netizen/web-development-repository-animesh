document.getElementById("registrationForm").addEventListener("submit", function(event) {

    event.preventDefault();

    var name = document.getElementById("name").value;
    var email = document.getElementById("email").value;
    var mobile = document.getElementById("mobile").value;
    var password = document.getElementById("password").value;
    var confirmPassword = document.getElementById("confirmPassword").value;
    var message = document.getElementById("message");

    // Check mobile number
    if (mobile.length != 10 || isNaN(mobile)) {
        message.style.color = "red";
        message.innerHTML = "Please enter a valid 10 digit mobile number";
    }

    // Check password length
    else if (password.length < 8) {
        message.style.color = "red";
        message.innerHTML = "Password must contain at least 8 characters";
    }

    // Check password confirmation
    else if (password != confirmPassword) {
        message.style.color = "red";
        message.innerHTML = "Passwords do not match";
    }

    // If everything is correct
    else {
        message.style.color = "green";
        message.innerHTML = "Registration Successful! Welcome " + name;
    }

});