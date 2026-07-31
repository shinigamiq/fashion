export default class CartItem {

    constructor(product) {

        this.product = product;

    }

    render() {

        return `

        <div class="cart-item" data-id="${this.product.id}" data-size="${this.product.size}" data-color="${this.product.color}">

            <img
                src="${this.product.image}"
                alt="${this.product.title}"
            >

            <div class="cart-info">

                <h4>${this.product.title}</h4>

                <p class="cart-price">
                    $${this.product.price}
                </p>

                <div class="cart-options">

                    <span>
                        Size:
                        <strong>${this.product.size}</strong>
                    </span>

                    <span class="cart-color">

                        Color

                        <span
                            class="color-preview"
                            style="background:${this.product.color}"
                        ></span>

                    </span>

                </div>

                <div class="quantity">

                    <button class="decrease">
                        −
                    </button>

                    <span>
                        ${this.product.quantity}
                    </span>

                    <button class="increase">
                        +
                    </button>

                </div>

            </div>

            <button class="remove-item">

                <i class="fa-solid fa-trash"></i>

            </button>

        </div>

        `;

    }

}