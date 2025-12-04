
function checkForm() {
    var email = document.getElementById("email").value.trim();
    var password = document.getElementById("password").value.trim();

    var errorEmail = document.getElementById("errorEmail");
    var errorPassword = document.getElementById("errorPassword");

    errorEmail.innerText = "";
    errorPassword.innerText = "";

    // ----- EMAIL VALIDATION -----
    if (email === "") {
        errorEmail.innerText = "Please enter email!";
        return;
    }

    var emailPattern = /^[^ ]+@[^ ]+\.[a-z]{2,3}$/;
    if (!emailPattern.test(email)) {
        errorEmail.innerText = "Please enter a valid email!";
        return;
    }

    // ----- PASSWORD VALIDATION -----
    if (password === "" || password.length < 8) {
        errorPassword.innerText = "Password must be at least 8 characters!";
        return;
    }

    var hasCapital = /[A-Z]/.test(password);
    var hasSmall = /[a-z]/.test(password);
    var hasNumber = /[0-9]/.test(password);
    var hasSpecial = /[^A-Za-z0-9]/.test(password);

    var missing = "";

    if (!hasCapital) missing += " Capital letter";
    if (!hasSmall) missing += " Small letter";
    if (!hasNumber) missing += " Number";
    if (!hasSpecial) missing += " Special character";

    if (missing !== "") {
        errorPassword.innerText = "Missing:" + missing;
        return;
    }

    // If everything is correct
    Toastify({
        text: "Form Submitted Successfully ✅",
        duration: 3000,
        close: true,
        gravity: "top", 
        position: "right", 
        stopOnFocus: true, 
        style: {
            background: "linear-gradient(to right, #00b09b, #96c93d)",
        },
        onClick: function () { } 
    }).showToast();
}
