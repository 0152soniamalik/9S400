let div = document.getElementById("my-div");
let button = document.getElementById("my-button");

button.addEventListener("click", () => {
  div.style.backgroundColor = "red";
});

div.addEventListener("click", () => {
  const maxX = window.innerWidth - div.offsetWidth;
  const maxY = window.innerHeight - div.offsetHeight;

  const randomX = Math.floor(Math.random() * maxX);
  const randomY = Math.floor(Math.random() * maxY);

  div.style.left = `${randomX}px`;
  div.style.top = `${randomY}px`;
});
