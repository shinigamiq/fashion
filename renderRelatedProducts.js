import ProductCard from "../components/ProductCard.js";

export default function renderRelatedProducts(products, currentProduct) {

    const container = document.querySelector(".related-grid");

    container.innerHTML = "";

    const related = products
        .filter(product =>

            product.category === currentProduct.category &&
            product.id !== currentProduct.id

        )
        .slice(0, 4);

    related.forEach(product => {

        const card = new ProductCard(product);

        container.innerHTML += card.render();

    });

}