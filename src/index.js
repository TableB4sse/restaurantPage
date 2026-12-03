import "./style.css";

const menuBtns = document.querySelectorAll(".menu-btn");
const asideCards = document.querySelectorAll(".aside-cards");
const asideMenuDisplay = document.querySelector(".aside-menu-display");
const bgVideo = document.querySelector(".background-video");
const webSiteTitle = document.querySelector("#website-title");
const menuDisplayImg = document.querySelector(".left-menu-display-img");
const menuDisplayTitle = document.querySelector("#menu-display-title");
const menuCloseBtns = document.querySelectorAll(".menu-close-btn");

function displayMenu() {
  menuBtns.forEach((menuBtn) => {
    menuBtn.addEventListener("click", () => {
    asideCards.forEach((asideCards) => {
      asideCards.classList.toggle("is-hidden");
    });
    asideMenuDisplay.classList.toggle("is-hidden");
    bgVideo.classList.toggle("is-hidden");
    webSiteTitle.classList.toggle("is-hidden");
    menuDisplayImg.classList.toggle("is-hidden");
    menuDisplayTitle.classList.toggle("is-hidden");
    });
  });
}

function closeMenu() {
  menuCloseBtns.forEach((menuCloseBtn) => {
    menuCloseBtn.addEventListener("click", () => {
      asideCards.forEach((asideCards) => {
        asideCards.classList.toggle("is-hidden");
      });
      asideMenuDisplay.classList.toggle("is-hidden");
      bgVideo.classList.toggle("is-hidden");
      webSiteTitle.classList.toggle("is-hidden");
      menuDisplayImg.classList.toggle("is-hidden");
      menuDisplayTitle.classList.toggle("is-hidden");
    });
  });
}

displayMenu();
closeMenu();
