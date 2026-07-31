import { cart, getTotal } from "../services/cartData.js";
import CartItem from "../components/CartItem.js";

export default function renderCart() {

    const items = document.querySelector(".cart-items");
    const total = document.querySelector(".cart-total strong");
    const badge = document.querySelector(".cart-count");

    // Update the badge if it exists
    if (badge) {
        badge.textContent = cart.reduce(
            (sum, item) => sum + item.quantity,
            0
        );
    }

    // If this page doesn't have the cart drawer, stop here
    if (!items || !total) return;

    items.innerHTML = "";

    cart.forEach(product => {
        const item = new CartItem(product);
        items.innerHTML += item.render();
    });

    total.textContent = "$" + getTotal();
}

