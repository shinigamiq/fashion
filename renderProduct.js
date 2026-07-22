import ratingStars from "./ratingStars.js";




export default function renderProduct(product) {

    console.log(product);
    console.log(product.images);

}

export default function renderProduct(product) {

    if (!product) {

        document.querySelector(".product-page").innerHTML =
            "<h2>Product not found</h2>";

        return;

    }

    document.querySelector(".product-brand").textContent =
        product.brand || "Premium";

    document.querySelector(".product-title").textContent =
        product.title;

    document.querySelector(".product-description").textContent =
        product.description;

    document.querySelector(".product-price").innerHTML =

        `
            <strong>$${product.price}</strong>

            ${product.oldPrice
            ?
            `<span class="old-price">$${product.oldPrice}</span>`
            :
            ""
        }
        `;

    document.querySelector(".product-rating").innerHTML =

        `
            ${ratingStars(product.rating)}

            <span>(${product.reviews} Reviews)</span>
        `;

    document.querySelector(".product-stock").textContent =

        product.stock > 0

            ? "✓ In Stock"

            : "✕ Out of Stock";

    const mainImage = document.querySelector("#main-product-image");


    mainImage.src = product.images?.[0] || product.image;
    console.log(mainImage.src);

    const thumbs = document.querySelector(".thumbnail-list");

    thumbs.innerHTML = "";

    (product.images || [product.image]).forEach((img, index) => {

        thumbs.innerHTML +=

            `
        <div class="thumbnail ${index === 0 ? "active" : ""}">

            <img src="${img}">

        </div>
        `;

    });

}