// ===============================
// Imports
// ===============================

import {

    renderCategories,
    renderFeaturedProducts,
    renderNewArrivals

} from "./pages/home.js";
import initProductSlider from "./components/ProductSlider.js";
import initCart from "./services/cart.js";


import initCartEvents from "./services/cartEvents.js";
import renderCart from "./utils/cartUI.js";
import { featuredProducts } from "./data/featuredProducts.js";
import { newArrivals } from "./data/newArrivals.js";
import addToCart from "./services/addToCart.js";
import flyToCart from "./services/flyToCart.js";
import initQuickView from "./services/quickViewEvents.js";
import initSearch from "./services/search.js";




// ===============================
// Render Components
// ===============================

renderCategories();
renderFeaturedProducts();
renderNewArrivals();

initProductSlider();
initCart();
initCartEvents();


initQuickView();
renderCart();
initSearch();
// ===============================
// Hero Animation
// ===============================

gsap.from(".hero-content", {
    x: -100,
    opacity: 0,
    duration: 1,
    ease: "power3.out"
});

gsap.from(".main-image", {
    y: 80,
    opacity: 0,
    duration: 1,
    delay: 0.3,
    ease: "power3.out"
});

gsap.from(".buyer-card", {
    y: -80,
    opacity: 0,
    duration: 1,
    delay: 0.6,
    ease: "back.out(1.7)"
});

gsap.from(".shipping-card", {
    x: 300,
    opacity: 0,
    duration: 1,
    delay: 1,
    ease: "power4.out"
});

gsap.from(".sale-card", {
    y: -100,
    opacity: 0,
    duration: 1,
    delay: 1.2,
    ease: "power4.out"
});


// promo banner

const tl = gsap.timeline();

tl.from(".badge", {
    y: -40,
    opacity: 0,
    duration: 0.6
})

    .from(".promo-content h2", {
        x: -100,
        opacity: 0,
        duration: 0.8
    })

    .from(".promo-content p", {
        x: -60,
        opacity: 0,
        duration: 0.6
    }, "-=0.3")

    .from(".promo-btn", {
        scale: 0,
        opacity: 0,
        duration: 0.6,
        ease: "back.out(1.7)",
        clearProps: "transform,opacity"
    }, "-=0.2")

    .from(".glasses", {
        x: 250,
        rotate: 20,
        opacity: 0,
        duration: 1
    }, "-=0.8")

    .from(".discount-tag", {
        scale: 0,
        rotate: -180,
        duration: 0.8,
        ease: "back.out(2)"
    }, "-=0.4");

// ===============================
// Category Cards Animation
// ===============================

window.addEventListener("load", () => {

    gsap.fromTo(
        ".category-card",
        {
            opacity: 0,
            y: 80
        },
        {
            opacity: 1,
            y: 0,
            duration: 3,
            stagger: 0.2,
            ease: "power3.out"
        }
    );

});

// ===============================
// Category Card Parallax
// ===============================

document.querySelectorAll(".category-card").forEach(card => {

    card.addEventListener("mousemove", (e) => {

        const rect = card.getBoundingClientRect();

        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;

        const rotateY = (x - rect.width / 2) / 20;
        const rotateX = -(y - rect.height / 2) / 20;

        card.style.transform = `
            perspective(900px)
            rotateX(${rotateX}deg)
            rotateY(${rotateY}deg)
            translateY(-8px)
        `;

    });

    card.addEventListener("mouseleave", () => {

        card.style.transform = `
            perspective(900px)
            rotateX(0deg)
            rotateY(0deg)
            translateY(0)
        `;

    });

});


const promo = document.querySelector(".promo-image");

promo.addEventListener("mousemove", (e) => {

    const rect = promo.getBoundingClientRect();

    const x = e.clientX - rect.width / 2;
    const y = e.clientY - rect.height / 2;

    gsap.to(".glasses", {
        x: x * 0.05,
        y: y * 0.05,
        rotateY: x * 0.05,
        rotateX: -y * 0.05,
        duration: 0.6
    });

});

promo.addEventListener("mouseleave", () => {

    gsap.to(".glasses", {
        x: 0,
        y: 0,
        rotateX: 0,
        rotateY: 0,
        duration: 0.8
    });

});


const filterButtons = document.querySelectorAll(".filter-btn");

filterButtons.forEach(button => {

    button.addEventListener("click", () => {

        filterButtons.forEach(btn =>
            btn.classList.remove("active")
        );

        button.classList.add("active");

        // Stop any previous animation
        gsap.killTweensOf(".arrival-grid .product-card");

        // Render the new products
        renderNewArrivals(button.dataset.category);

        // Animate the new cards
        gsap.fromTo(
            ".arrival-grid .product-card",
            {
                opacity: 0,
                y: 40
            },
            {
                opacity: 1,
                y: 0,
                duration: 0.5,
                stagger: 0.08,
                ease: "power2.out"
            }
        );

    });

});



document.addEventListener("click", (e) => {

    const button = e.target.closest(".category-btn");

    if (!button) return;

    // Scroll to New Arrivals
    document.getElementById("shop").scrollIntoView({
        behavior: "smooth"
    });

    // Click the corresponding filter after scrolling
    setTimeout(() => {

        const category = button.dataset.category;

        const filter = document.querySelector(
            `.filter-btn[data-category="${category}"]`
        );

        if (filter) {
            filter.click();
        }

    }, 500);

});






gsap.registerPlugin(ScrollTrigger);
gsap.set(".feature-card", {
    opacity: 1,
    y: 0
});

ScrollTrigger.create({
    trigger: ".features",
    start: "top 75%",
    onEnter: () => {
        gsap.from(".feature-card", {
            y: 70,
            opacity: 0,
            stagger: 0.18,
            duration: 1,
            ease: "power3.out"
        });
    }
});










// Trending Collection
gsap.from(".trend-big", {

    scrollTrigger: {
        trigger: ".trending",
        start: "top 75%"
    },

    x: -100,
    opacity: 0,
    duration: 1

});

gsap.from(".trend-small", {

    scrollTrigger: {
        trigger: ".trending",
        start: "top 75%"
    },

    y: 80,
    opacity: 0,
    stagger: 0.2,
    duration: 1

});


//Customer
gsap.fromTo(
    ".testimonial-card",
    {
        opacity: 0,
        y: 80
    },
    {
        opacity: 1,
        y: 0,
        stagger: 0.2,
        duration: 1,
        ease: "power3.out",
        scrollTrigger: {
            trigger: ".testimonials",
            start: "top 75%",
            once: true
        }
    }
);





//brands
const track = document.querySelector(".brands-track");

gsap.to(track, {

    x: "-50%",

    duration: 20,

    ease: "none",

    repeat: -1

});


//social gellary
gsap.from(".insta-item", {

    opacity: 0,

    y: 50,

    duration: 0.8,

    stagger: 0.1,

    ease: "power3.out"

});

//newsletter
const newsletterTL = gsap.timeline({

    scrollTrigger: {
        trigger: ".newsletter",
        start: "top 75%"
    }

});

newsletterTL

    .from(".newsletter-content span", {

        y: 40,
        opacity: 0,
        duration: .5

    })

    .from(".newsletter-content h2", {

        x: -80,
        opacity: 0,
        duration: .8

    })

    .from(".newsletter-content p", {

        x: -50,
        opacity: 0,
        duration: .6

    }, "-=.3")

    .from(".newsletter-form", {

        x: 120,
        opacity: 0,
        duration: 1

    }, "-=.5"
    );


//footer

gsap.from(".footer-column", {

    scrollTrigger: {

        trigger: ".footer",

        start: "top 85%"

    },

    y: 60,

    opacity: 0,

    stagger: 0.15,

    duration: 0.8,

    ease: "power3.out"

});

gsap.from(".footer-bottom", {

    scrollTrigger: {

        trigger: ".footer",

        start: "top 75%"

    },

    opacity: 0,

    y: 30,

    duration: 0.8,

    delay: 0.3

});




document.querySelectorAll(".footer-category-links a").forEach(link => {

    link.addEventListener("click", (e) => {

        e.preventDefault();

        document.getElementById("shop").scrollIntoView({
            behavior: "smooth"
        });

        setTimeout(() => {

            const category = link.dataset.category;

            const filter = document.querySelector(
                `.filter-btn[data-category="${category}"]`
            );

            if (filter) {
                filter.click();
            }

        }, 500);

    });

});






const allProducts = [
    ...featuredProducts,
    ...newArrivals
];

document.addEventListener("click", (e) => {

    const btn = e.target.closest(".cart-btn");

    if (!btn) return;

    const id = Number(btn.dataset.id);

    const product = allProducts.find(p => p.id === id);

    if (!product) return;

    flyToCart(btn);

    addToCart({

        ...product,

        quantity: 1,

        size: product.sizes?.[0] || "",

        color: product.colors?.[0] || ""

    });

});


