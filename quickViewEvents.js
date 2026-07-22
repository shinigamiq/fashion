import renderQuickView from "../utils/quickViewUI.js";

import { featuredProducts } from "../data/featuredProducts.js";

import { newArrivals } from "../data/newArrivals.js";

const allProducts = [

    ...featuredProducts,

    ...newArrivals

];

export default function initQuickView() {

    document.addEventListener("click", (e) => {

        const btn = e.target.closest(".quick-view-btn");

        if (!btn) return;

        const id = Number(btn.dataset.id);

        const product = allProducts.find(p => p.id === id);

        renderQuickView(product);

        gsap.from(".quick-modal", {

            scale: .8,

            opacity: 0,

            duration: .4,

            ease: "back.out(1.7)"

        });

    });

    document.addEventListener("click", (e) => {

        if (

            e.target.closest(".close-quick") ||

            e.target.classList.contains("quick-overlay")

        ) {

            document.querySelector(".quick-view-container").innerHTML = "";

        }

    });

}