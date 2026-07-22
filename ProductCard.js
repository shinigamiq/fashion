import ratingStars from "../utils/ratingStars.js";
import calculateDiscount from "../utils/calculateDiscount.js";




export default class ProductCard {

    constructor(product) {
        this.product = product;
    }

    render() {

        return `

        <article class="product-card">

            <div class="product-image">

                <span class="badge">

                 ${this.product.oldPrice

                ?

                `-${calculateDiscount(

                    this.product.price,

                    this.product.oldPrice

                )}%`

                :

                "NEW"

            }

                </span>

                


                <div class="product-actions">

                    <button class="wishlist-btn">
                        <i class="fa-regular fa-heart"></i>
                    </button>

                    

                </div>

                <a href="product.html?id=${this.product.id}" class="product-link">

                  <img
                      src="${this.product.images?.[0] || this.product.image}"
                      alt="${this.product.title}"
                    >
               </a>

            </div>

            <div class="product-info">

                <span class="brand">
                    ${this.product.brand || "Premium"}
                </span>

                <h3>

                   <a
                     href="product.html?id=${this.product.id}"
                     class="product-title-link">

                     ${this.product.title}
                   </a>
                </h3>

                <div class="rating">

                    ${ratingStars(this.product.rating)}

                    <span>
                        (${this.product.reviews || 0} Reviews)
                    </span>

                </div>

                <div class="shipping">

                    ✓ In Stock

                    • Free Shipping

                </div>

                <div class="price-row">

                    <div class="price">

                        <h4>

                            LE ${this.product.price}

                        </h4>

                        ${this.product.oldPrice ? `

                          <span class="old-price">
                              LE ${this.product.oldPrice}
                         </span>

                        ` : ""}

                    </div>

                    <button class="cart-btn" data-id="${this.product.id}">
                        <i class="fa-solid fa-cart-shopping"></i>
                    </button>

                </div>

            </div>

        </article>

        `;

    }

}