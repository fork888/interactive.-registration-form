const form = document.getElementById("registrationForm")

const username = document.getElementById("username")
const email = document.getElementById("email")
const password = document.getElementById("password")
const confirmPassword = document.getElementById("confirmPassword")

const usernameError = document.getElementById("usernameError")
const emailError = document.getElementById("emailError")
const passwordError = document.getElementById("passwordError")
const confirmPasswordError = document.getElementById("confirmPasswordError")

// Load saved username
const savedUsername = localStorage.getItem("username")

if (savedUsername) {
    username.value = savedUsername
}

// Username validation
function validateUsername() {
    if (username.value.trim() === "") {
        usernameError.textContent = "Username is required"
        return false
    }

    if (username.value.length < 3) {
        usernameError.textContent = "Username must be at least 3 characters"
        return false
    }

    usernameError.textContent = ""
    return true
}

// Email validation
function validateEmail() {
    if (email.validity.valueMissing) {
        emailError.textContent = "Email is required"
        return false
    }

    if (email.validity.typeMismatch) {
        emailError.textContent = "Enter a valid email address"
        return false
    }

    emailError.textContent = ""
    return true
}

// Password validation
function validatePassword() {
    if (password.value === "") {
        passwordError.textContent = "Password is required"
        return false
    }

    if (password.value.length < 8) {
        passwordError.textContent = "Password must be at least 8 characters"
        return false
    }

    if (!/(?=.*[a-z])(?=.*[A-Z])(?=.*\d)/.test(password.value)) {
        passwordError.textContent =
            "Password needs uppercase, lowercase, and a number"
        return false
    }

    passwordError.textContent = ""
    return true
}

// Confirm password validation
function validateConfirmPassword() {
    if (confirmPassword.value === "") {
        confirmPasswordError.textContent = "Please confirm your password"
        return false
    }

    if (confirmPassword.value !== password.value) {
        confirmPasswordError.textContent = "Passwords do not match"
        return false
    }

    confirmPasswordError.textContent = ""
    return true
}

// Real-time validation
username.addEventListener("input", validateUsername)
email.addEventListener("input", validateEmail)
password.addEventListener("input", validatePassword)
confirmPassword.addEventListener("input", validateConfirmPassword)

// Form submission
form.addEventListener("submit", function (event) {
    event.preventDefault()

    const usernameValid = validateUsername()
    const emailValid = validateEmail()
    const passwordValid = validatePassword()
    const confirmPasswordValid = validateConfirmPassword()

    if (
        usernameValid &&
        emailValid &&
        passwordValid &&
        confirmPasswordValid
    ) {
        localStorage.setItem("username", username.value)

        alert("Registration Successful!")

        form.reset()
    } else {
        if (!usernameValid) {
            username.focus()
        } else if (!emailValid) {
            email.focus()
        } else if (!passwordValid) {
            password.focus()
        } else {
            confirmPassword.focus()
        }
    }
})