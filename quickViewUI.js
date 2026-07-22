import QuickView from "../components/QuickView.js";

export default function renderQuickView(product) {

    document
        .querySelector(".quick-view-container")
        .innerHTML = new QuickView(product).render();

}