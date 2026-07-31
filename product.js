// ===============================
// Imports
// ===============================

import renderCart from "./utils/cartUI.js";
import { featuredProducts } from "./data/featuredProducts.js";
import { newArrivals } from "./data/newArrivals.js";

import ratingStars from "./utils/ratingStars.js";
import addToCart from "./services/addToCart.js";
import renderRelatedProducts from "./utils/renderRelatedProducts.js";

import initCart from "./services/cart.js";
import initCartEvents from "./services/cartEvents.js";

initCart();
initCartEvents();
renderCart();

// ===============================
// Products
// ===============================

const products = [
    ...featuredProducts,
    ...newArrivals
];

// ===============================
// Get Product
// ===============================

const params = new URLSearchParams(window.location.search);
const id = Number(params.get("id"));

const product = products.find(item => item.id === id);

if (!product) {

    document.querySelector(".product-page").innerHTML = `
        <h1 style="padding:100px;text-align:center">
            Product Not Found
        </h1>
    `;

    throw new Error("Product not found");
}

// ===============================
// State
// ===============================

let quantity = 1;

let currentVariant = product.variants[0];

let selectedColor = currentVariant.color;

let selectedSize = currentVariant.sizes[0];

// ===============================
// Product Info
// ===============================

document.querySelector(".product-brand").textContent =
    product.brand || "Premium";

document.querySelector(".product-title").textContent =
    product.title;

document.querySelector(".product-description").textContent =
    product.description;

document.querySelector(".product-stock").textContent =
    product.stock > 0
        ? "✓ In Stock"
        : "✕ Out Of Stock";

document.querySelector(".product-price").innerHTML = `
    <strong>LE ${product.price}</strong>

    ${product.oldPrice
        ? `<span class="old-price">LE ${product.oldPrice}</span>`
        : ""
    }
`;

document.querySelector(".product-rating").innerHTML = `
    ${ratingStars(product.rating)}
    <span>(${product.reviews} Reviews)</span>
`;



// ===============================
// Gallery
// ===============================

const mainImage = document.querySelector("#mainImage");
const thumbList = document.querySelector(".thumbnail-list");

function renderGallery() {

    mainImage.src = currentVariant.images[0];

    thumbList.innerHTML = "";

    currentVariant.images.forEach((image, index) => {

        const thumb = document.createElement("div");

        thumb.className = `thumbnail ${index === 0 ? "active" : ""}`;

        thumb.innerHTML = `
            <img src="${image}" alt="">
        `;

        thumb.addEventListener("click", () => {

            mainImage.src = image;

            document.querySelectorAll(".thumbnail").forEach(item =>
                item.classList.remove("active")
            );

            thumb.classList.add("active");

        });

        thumbList.appendChild(thumb);

    });

}

renderGallery();


// ===============================
// Colors
// ===============================

const colorsContainer = document.querySelector(".product-colors");

function renderColors() {

    colorsContainer.innerHTML = "";

    product.variants.forEach((variant, index) => {

        colorsContainer.innerHTML += `
            <button
                class="color-btn ${variant.color === selectedColor ? "active" : ""}"
                data-index="${index}"
                style="background:${variant.color}">
            </button>
        `;

    });

    document.querySelectorAll(".color-btn").forEach(button => {

        button.addEventListener("click", () => {

            currentVariant =
                product.variants[Number(button.dataset.index)];

            selectedColor = currentVariant.color;

            selectedSize = currentVariant.sizes[0];

            renderGallery();

            renderSizes();

            renderColors();

        });

    });

}

renderColors();


// ===============================
// Sizes
// ===============================

const sizesContainer = document.querySelector(".product-sizes");

function renderSizes() {

    sizesContainer.innerHTML = "";

    currentVariant.sizes.forEach(size => {

        sizesContainer.innerHTML += `
            <button
                class="size-btn ${size === selectedSize ? "active" : ""}"
                data-size="${size}">
                ${size}
            </button>
        `;

    });

    document.querySelectorAll(".size-btn").forEach(button => {

        button.addEventListener("click", () => {

            selectedSize = button.dataset.size;

            renderSizes();

        });

    });

}

renderSizes();







// ===============================
// Quantity
// ===============================

const quantityElement =
    document.querySelector(".quantity");

document.querySelector(".plus").onclick = () => {

    quantity++;

    quantityElement.textContent = quantity;

};

document.querySelector(".minus").onclick = () => {

    if (quantity > 1) {

        quantity--;

        quantityElement.textContent = quantity;

    }

};




// ===============================
// Add To Cart
// ===============================

document.querySelector(".add-cart-btn").addEventListener("click", () => {

    addToCart({

        ...product,

        image: currentVariant.images[0],

        quantity,

        color: selectedColor,

        size: selectedSize

    });

});





// ===============================
// Related Products
// ===============================

renderRelatedProducts(products, product);