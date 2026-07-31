
import { categories } from "../data/categories.js";

import CategoryCard from "../components/CategoryCard.js";
import ProductCard from "../components/ProductCard.js";


import { featuredProducts } from "../data/featuredProducts.js";
import { newArrivals } from "../data/newArrivals.js";




export function renderCategories() {

    const grid = document.querySelector(".categories-grid");

    grid.innerHTML = "";

    categories.forEach(category => {

        const card = new CategoryCard(category);

        grid.innerHTML += card.render();

    });

    return document.querySelectorAll(".category-card");
}












export function renderFeaturedProducts() {

    const track = document.querySelector(".products-track");

    if (!track) return;

    track.innerHTML = "";

    featuredProducts.forEach(product => {

        const card = new ProductCard(product);

        track.innerHTML += card.render();

    });

}




export function renderNewArrivals(category = "all") {

    const grid = document.querySelector(".arrival-grid");

    if (!grid) return;

    grid.innerHTML = "";

    const filtered = newArrivals.filter(product => {

        if (category === "all") return true;

        return product.category === category;

    });

    filtered.forEach(product => {

        const card = new ProductCard(product);

        grid.innerHTML += card.render();

    });

}