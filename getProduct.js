import { featuredProducts } from "../data/featuredProducts.js";
import { newArrivals } from "../data/newArrivals.js";

const allProducts = [

    ...featuredProducts,

    ...newArrivals

];

export default function getProduct(id) {

    return allProducts.find(product => product.id == id);

}