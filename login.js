let form = document.querySelector("form");
form.addEventListener("submit",function(e){
    e.preventDefault();
    let password = document.getElementById("password").value.trim();
    let email = document.getElementById("email").value.trim();
    if (!email || !password) {
    alert("All fields are required");
    return;
    }
    let users = JSON.parse(localStorage.getItem("users"));
    let validUser = users.find(user => 
        user.email === email && user.password === password
    );
    if (!validUser) {
        alert("Invalid email or password");
        return;
    }
    alert("Login successful");
    window.location.href = "home.html";
})