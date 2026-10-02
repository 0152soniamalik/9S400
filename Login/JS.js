const button = document.getElementById("loginBtn");

button.addEventListener("click", function(){

    let username = document.getElementById("username").value;

    let password = document.getElementById("password").value;

    if(username === "" || password === "")
    {
        alert("Please fill all fields");
    }
    else
    {
        alert("Login Successful");
    }

});