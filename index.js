const light = document.getElementById("cursor-light");

document.addEventListener("mousemove",(e)=>{

    light.style.left = e.clientX + "px";
    light.style.top = e.clientY + "px";

});

const nav = document.querySelector("nav");

window.addEventListener("scroll",()=>{

    if(window.scrollY > 40){

        nav.classList.add("scrolled");

    }else{

        nav.classList.remove("scrolled");

    }

});