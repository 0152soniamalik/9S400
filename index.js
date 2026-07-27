const button = document.getElementById("my-button");
const div = document.getElementById("my-div");

button.addEventListener("click", function () {
    div.innerHTML = "Button Clicked Successfully!";
    div.style.backgroundColor = "lightgreen";
    button.style.backgroundColor = "green";
});