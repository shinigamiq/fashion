import { cart, saveCart } from "./cartData.js";
import renderCart from "../utils/cartUI.js";

export default function addToCart(product) {

    const existing = cart.find(item =>

        item.id === product.id &&
        item.size === product.size &&
        item.color === product.color

    );

    if (existing) {

        existing.quantity += product.quantity;

    } else {

        cart.push({

            ...product

        });

    }

    saveCart();

    renderCart();

}