const div = document.getElementById("myDiv");
const button = document.getElementById("myButton");
const input = document.getElementById("colorInput");

const lightBtn = document.getElementById("lightBtn");
const darkBtn = document.getElementById("darkBtn");

const container = document.querySelector(".container");

// Change Box Color

button.addEventListener("click", () => {

    let color = input.value.trim();

    const test = new Option().style;
    test.color = color;

    if(test.color === ""){

        alert("Please enter a valid color!");

    }

    else{

        div.style.backgroundColor = color;

    }

});


// Light Theme

lightBtn.addEventListener("click",()=>{

    document.body.style.backgroundImage="url('images/light.jpg')";

    container.style.background="rgba(255,255,255,.75)";

    container.style.color="black";

    input.style.background="white";
    input.style.color="black";

    button.style.background="#4CAF50";
    button.style.color="white";

});


// Dark Theme

darkBtn.addEventListener("click",()=>{

    document.body.style.backgroundImage="url('images/dark.jpg')";

    container.style.background="rgba(0,0,0,.65)";

    container.style.color="white";

    input.style.background="#333";
    input.style.color="white";

    button.style.background="#ff9800";
    button.style.color="white";

});