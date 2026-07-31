// ===============================
// Imports
// ===============================

import { featuredProducts } from "../data/featuredProducts.js";
import { newArrivals } from "../data/newArrivals.js";

import renderSearchResults from "../utils/searchUI.js";


// ===============================
// Products
// ===============================

const products = [

    ...featuredProducts,
    ...newArrivals

];


// ===============================
// Search
// ===============================

export default function initSearch() {

    const input = document.querySelector("#search-input");

    const results = document.querySelector(".search-results");

    if (!input || !results) return;

    input.addEventListener("input", () => {

        const value = input.value.trim().toLowerCase();

        if (value === "") {

            results.classList.remove("active");
            results.innerHTML = "";

            return;

        }

        const filtered = products.filter(product =>

            product.title.toLowerCase().includes(value)

            ||

            (product.brand || "")
                .toLowerCase()
                .includes(value)

            ||

            product.category
                .toLowerCase()
                .includes(value)

        );

        renderSearchResults(filtered);

    });

}
const toggle = document.querySelector(".search-toggle");

const searchBox = document.querySelector(".search-box");

const input = document.querySelector("#search-input");

toggle.addEventListener("click", () => {

    searchBox.classList.toggle("active");

    if (searchBox.classList.contains("active")) {

        input.focus();

    }

});

document.addEventListener("click", (e) => {

    if (
        !e.target.closest(".search-wrapper")
    ) {

        searchBox.classList.remove("active");

    }

});