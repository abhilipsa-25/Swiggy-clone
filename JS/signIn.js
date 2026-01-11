const signupForm = document.querySelector("#signupForm");
const username = document.querySelector("#username");
const phoneNo = document.querySelector("#phoneNo");
const signupEmail = document.querySelector("#email");
const signupPassword = document.querySelector("#password");
const conPassword = document.querySelector("#conPassword");
const address = document.querySelector("#address");

signupForm.addEventListener("submit", function (e) {
    e.preventDefault();
     const details = {
        username: username.value,
        phoneNo: phoneNo.value,
        email: email.value,
        password: password.value,
        conPassword: conPassword.value,
        address: address.value
    }
    console.log(JSON.stringify(details));
    if(username.value !== "" && phoneNo.value !=="" && email.value !=="" && password.value !=="" && conPassword.value !=="" && address.value !==""){
        if(password.value !==conPassword.value){
            alert("Password and confirm Password do not match !!")
            return;
        }
        localStorage.setItem("details",JSON.stringify(details))
        alert("Registration successfully.")
        window.location.href = "../Pages/loginPage.html"
    }else{
        alert("Invalid details")
    }
});
