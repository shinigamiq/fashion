export default function renderSearchResults(products) {

    const results = document.querySelector(".search-results");

    results.innerHTML = "";

    if (products.length === 0) {

        results.innerHTML =

            `
            <div class="search-item">

                No products found

            </div>
        `;

        results.classList.add("active");

        return;

    }

    products.slice(0, 6).forEach(product => {

        results.innerHTML +=

            `
            <a
                href="product.html?id=${product.id}"
                class="search-item"
            >

                <img
                    src="${product.image}"
                    alt="${product.title}"
                >

                <div class="search-info">

                    <h4>${product.title}</h4>

                    <span>$${product.price}</span>

                </div>

            </a>
        `;

    });

    results.classList.add("active");

    document.addEventListener("click", (e) => {

        if (!e.target.closest(".search-box")) {

            results.classList.remove("active");

        }

    });
}

