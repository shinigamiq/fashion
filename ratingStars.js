export default function ratingStars(rating = 5) {

    let html = "";

    const full = Math.floor(rating);

    const half = rating - full >= 0.5;

    for (let i = 0; i < full; i++) {

        html += `<i class="fa-solid fa-star"></i>`;

    }

    if (half) {

        html += `<i class="fa-solid fa-star-half-stroke"></i>`;

    }

    const empty = 5 - full - (half ? 1 : 0);

    for (let i = 0; i < empty; i++) {

        html += `<i class="fa-regular fa-star"></i>`;

    }

    return html;

}   