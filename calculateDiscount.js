export default function calculateDiscount(price, oldPrice) {

    if (!oldPrice) return null;

    return Math.round(

        ((oldPrice - price) / oldPrice) * 100

    );

}