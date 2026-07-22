export default function flyToCart(button) {

    const card = button.closest(".product-card");

    if (!card) return;

    const image = card.querySelector("img");

    const cartIcon = document.querySelector(".cart-icon");

    if (!image || !cartIcon) return;

    const clone = image.cloneNode(true);

    const imageRect = image.getBoundingClientRect();

    const cartRect = cartIcon.getBoundingClientRect();

    clone.style.position = "fixed";
    clone.style.left = imageRect.left + "px";
    clone.style.top = imageRect.top + "px";
    clone.style.width = imageRect.width + "px";
    clone.style.height = imageRect.height + "px";
    clone.style.objectFit = "contain";
    clone.style.pointerEvents = "none";
    clone.style.zIndex = "9999";

    document.body.appendChild(clone);

    button.disabled = true;

    gsap.to(clone, {

        x: cartRect.left - imageRect.left,
        y: cartRect.top - imageRect.top,
        scale: .2,
        rotation: 360,
        duration: .8,
        ease: "power3.inOut",

        onComplete() {

            clone.remove();

            button.disabled = false;

            cartIcon.classList.add("active");

            setTimeout(() => {

                cartIcon.classList.remove("active");

            }, 300);

            gsap.timeline()

                .to(cartIcon, {

                    scale: 1.25,
                    duration: .12

                })

                .to(cartIcon, {

                    rotate: -12,
                    duration: .08

                })

                .to(cartIcon, {

                    rotate: 12,
                    duration: .08

                })

                .to(cartIcon, {

                    rotate: 0,
                    scale: 1,
                    duration: .15

                });

        }

    });

}