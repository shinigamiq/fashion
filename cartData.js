export let cart = JSON.parse(localStorage.getItem("cart")) || [];

export function saveCart() {

    localStorage.setItem("cart", JSON.stringify(cart));

}

export function getTotal() {

    return cart.reduce((total, item) => {

        return total + item.price * item.quantity;

    }, 0);

}