export default class QuickView {

    constructor(product) {

        this.product = product;

    }

    render() {

        return `

<div class="quick-overlay">

    <div class="quick-modal">

        <button class="close-quick">

            <i class="fa-solid fa-xmark"></i>

        </button>

        <div class="quick-image">

            <img
                src="${this.product.image}"
                alt="${this.product.title}"
            >

        </div>

        <div class="quick-info">

            <span>${this.product.brand}</span>

            <h2>${this.product.title}</h2>

            <h3>$${this.product.price}</h3>

            <div class="rating">

                ⭐⭐⭐⭐⭐

            </div>

            <p>

                Premium quality product designed for comfort and style.

            </p>

            <button
                class="quick-add"
                data-id="${this.product.id}">

                Add To Cart

            </button>

        </div>

    </div>

</div>

`;

    }

}