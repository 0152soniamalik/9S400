let div=document.getElementById("my-div");
let button=document.getElementById("my-button");
const button2 = document.getElementById("my-button-2");


button.addEventListener("click",()=>{
    div.style.backgroundColor="red";
});

button2.addEventListener("click", () => {
    div.style.backgroundColor = "aquamarine";
    alert("😒  Congratulations! You ignored the instructions.! 😑");
});