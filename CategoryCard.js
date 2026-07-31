export default class CategoryCard {
    constructor(category) {
        this.category = category;
    }

    render() {
        return `
            <article class="category-card">

                <div class="category-image">
                    <img src="${this.category.image}" alt="${this.category.title}">
                </div>

                <div class="category-content">

                    <div>
                        <h3>${this.category.title}</h3>
                        <p>${this.category.items} Products</p>
                    </div>

                    <button
                     class="category-btn"
                     data-category="${this.category.title.toLowerCase()}"
                    >
                      →
                    </button>

                </div>

            </article>
        `;
    }
}