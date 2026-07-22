const menu =
    document.querySelector(".navbar");

const openBtn =
    document.querySelector(".menu-toggle");

const closeBtn =
    document.querySelector(".close-menu");

const overlay =
    document.querySelector(".menu-overlay");

openBtn.onclick = () => {

    menu.classList.add("active");

    overlay.classList.add("active");

};

closeBtn.onclick = () => {

    menu.classList.remove("active");

    overlay.classList.remove("active");

};

overlay.onclick = () => {

    menu.classList.remove("active");

    overlay.classList.remove("active");

};