const openButton = document.querySelector(".openpart");
const closeButton = document.querySelector(".closeButton");
const overlay = document.querySelector(".overlay");
const modl = document.querySelector(".modl");

function modalTriger() {
  overlay.classList.toggle("closed");
  setTimeout(function () {
    modl.classList.toggle("modlclosed");
  }, 0);
}

function overlayClick(event) {
  if (event.target.classList.contains("overlay")) {
    modalTriger();
  }
}

openButton.addEventListener("click", modalTriger);
closeButton.addEventListener("click", modalTriger);
overlay.addEventListener("click", overlayClick);
