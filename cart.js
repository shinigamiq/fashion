export default function initCart() {

    const cart = document.querySelector(".cart");

    const overlay = document.querySelector(".cart-overlay");

    const openBtn = document.querySelector(".cart-icon");

    const closeBtn = document.querySelector(".close-cart");

    if (!cart || !overlay || !openBtn || !closeBtn) {

        console.error("Cart elements are missing.");

        return;

    }

    function openCart(e) {

        e.preventDefault();

        cart.classList.add("active");

        overlay.classList.add("active");

    }

    function closeCart() {

        cart.classList.remove("active");

        overlay.classList.remove("active");

    }

    openBtn.addEventListener("click", openCart);

    closeBtn.addEventListener("click", closeCart);

    overlay.addEventListener("click", closeCart);

}