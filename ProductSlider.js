export default function initProductSlider() {

    const track = document.querySelector(".products-track");
    const cards = track.querySelectorAll(".product-card");

    const next = document.querySelector(".next");
    const prev = document.querySelector(".prev");

    if (!track || cards.length === 0) return;

    let current = 0;

    const gap = 30;
    const cardWidth = cards[0].getBoundingClientRect().width + gap;

    next.addEventListener("click", () => {

        const maxIndex = cards.length - Math.floor(track.parentElement.offsetWidth / cardWidth);

        current = Math.min(current + 1, Math.max(maxIndex, 0));

        track.style.transform = `translateX(-${current * cardWidth}px)`;

    });

    prev.addEventListener("click", () => {

        current = Math.max(current - 1, 0);

        track.style.transform = `translateX(-${current * cardWidth}px)`;

    });

    // ==============================
    // Auto Slide
    // ==============================

    let autoSlide = setInterval(slideNext, 3000);

    function slideNext() {

        const maxIndex = cards.length - Math.floor(track.parentElement.offsetWidth / cardWidth);

        current++;

        if (current > maxIndex) {
            current = 0;
        }

        track.style.transform = `translateX(-${current * cardWidth}px)`;

    }

    // Pause autoplay when hovering
    track.addEventListener("mouseenter", () => {

        clearInterval(autoSlide);

    });

    // Resume autoplay when mouse leaves
    track.addEventListener("mouseleave", () => {

        autoSlide = setInterval(slideNext, 3000);

    });



}

