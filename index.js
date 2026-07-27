let div=document.getElementById("my-div");
let button=document.getElementById("my-button");

button.addEventListener("click",()=>{
    div.classList.toggle("is-active");
    button.animate(
        [
            { transform: "translateY(0) scale(1)" },
            { transform: "translateY(-3px) scale(1.02)" },
            { transform: "translateY(0) scale(1)" }
        ],
        {
            duration: 220,
            easing: "ease-out"
        }
    );
})