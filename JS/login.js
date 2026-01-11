const loginForm = document.querySelector(".login-box");
const loginEmail = document.querySelector("#phEmail");
const loginPassword = document.querySelector("#password");

loginForm.addEventListener("submit", function (e) {
    e.preventDefault();
    const storedUser = JSON.parse(localStorage.getItem("details"));
    if (!storedUser) {
        alert("No registered user found! Please sign up first.");
        return;
    }
    if (
        (phEmail.value === storedUser.email || phEmail.value === storedUser.phoneNo) &&
        password.value === storedUser.password
    ) {
        localStorage.setItem("loggedIn", "true");
        alert("Login Successful!");
        window.location.href = "../index.html";
    } else {
        alert("Invalid email or password");
    }
});
