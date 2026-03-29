const burger = document.querySelector("[data-img]");
const menu = document.querySelector("[data-ul]");

burger.addEventListener("click", () => {
    menu.classList.toggle("open");
});




