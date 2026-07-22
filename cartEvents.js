import { cart, saveCart } from "./cartData.js";
import renderCart from "../utils/cartUI.js";

export default function initCartEvents() {

    document.addEventListener("click", (e) => {

        const card = e.target.closest(".cart-item");

        if (!card) return;

        const id = Number(card.dataset.id);
        const size = card.dataset.size;
        const color = card.dataset.color;

        const product = cart.find(item =>

            item.id === id &&
            item.size === size &&
            item.color === color

        );

        // ===============================
        // Remove
        // ===============================

        if (e.target.closest(".remove-item")) {

            const index = cart.findIndex(item =>

                item.id === id &&
                item.size === size &&
                item.color === color

            );

            if (index !== -1) {

                cart.splice(index, 1);

                saveCart();
                renderCart();

            }

            return;
        }

        if (!product) return;

        // ===============================
        // Increase
        // ===============================

        if (e.target.closest(".increase")) {

            product.quantity++;

        }

        // ===============================
        // Decrease
        // ===============================

        if (e.target.closest(".decrease")) {

            product.quantity--;

            if (product.quantity <= 0) {

                const index = cart.findIndex(item =>

                    item.id === id &&
                    item.size === size &&
                    item.color === color

                );

                if (index !== -1) {

                    cart.splice(index, 1);

                }

            }

        }

        saveCart();
        renderCart();

    });

}