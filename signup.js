let form = document.querySelector("form");


form.addEventListener("submit",function(e){
    e.preventDefault();
    let username = document.getElementById("username").value.trim();
    let email = document.getElementById("email").value.trim();
    let password = document.getElementById("password").value.trim();
    if (!username || !email || !password) {
    alert("All fields are required");
    return;
    }
    let users = JSON.parse(localStorage.getItem("users")) || [];
    let exists = users.some(user => user.email === email);
    if(exists){
        alert("User already exists");
        return;
    }
    let newUser = {
        "username": username,
        "email": email,
        "password": password
    };
    users.push(newUser);
    localStorage.setItem("users", JSON.stringify(users));
    alert("Signup successful");
    window.location.href = "home.html";
})
