let time = 2 * 24 * 60 * 60 + 14 * 60 * 60 + 35 * 60 + 48;

setInterval(() => {
    if (time <= 0) return;

    time--;

    let days = Math.floor(time / 86400);
    let hours = Math.floor((time % 86400) / 3600);
    let minutes = Math.floor((time % 3600) / 60);
    let seconds = time % 60;

    document.getElementById("days").textContent = days.toLocaleString("fa-IR");
    document.getElementById("hours").textContent = hours.toLocaleString("fa-IR");
    document.getElementById("minutes").textContent = minutes.toLocaleString("fa-IR");
    document.getElementById("seconds").textContent = seconds.toLocaleString("fa-IR");
}, 1000);


document.getElementById("seconds").textContent =
    seconds.toLocaleString("fa-IR");

let circles = document.querySelectorAll(".circle");
let colorName = document.getElementById("colorName");

circles.forEach(circle => {
    circle.addEventListener("click", () => {

        circles.forEach(item => item.classList.remove("active"));

        circle.classList.add("active");

        colorName.textContent = "رنگ : " + circle.dataset.color;
    });
});



let quantity = 0;

const price = 160000;
const maxQuantity = 6;

const addToCart = document.querySelectorAll(".addToCart");
const cartBar = document.getElementById("cartBar");

const cartCount = document.getElementById("cartCount");
const quantityText = document.getElementById("quantity");
const totalPrice = document.getElementById("totalPrice");

const increase = document.getElementById("increase");
const decrease = document.getElementById("decrease");

function updateCart() {

    quantityText.textContent = quantity;

    cartCount.textContent = quantity;

    totalPrice.textContent = (quantity * price).toLocaleString("fa-IR");

    if (quantity > 0) {
        cartBar.classList.remove("d-none");
    } else {
        cartBar.classList.add("d-none");
    }

    addToCart.forEach(button => {

        button.disabled = quantity >= maxQuantity;

        button.querySelector("span").textContent =
            quantity >= maxQuantity ? "موجودی تمام شد" : "اضافه به سبد خرید";

    });

    increase.disabled = quantity >= maxQuantity;
    decrease.disabled = quantity <= 0;
}



addToCart.forEach(button => {

    button.addEventListener("click", () => {

        if (quantity < maxQuantity) {
            quantity++;
            updateCart();
        }

    });

});



increase.addEventListener("click", () => {

    if (quantity < maxQuantity) {
        quantity++;
        updateCart();
    }

});



decrease.addEventListener("click", () => {

    if (quantity > 0) {
        quantity--;
        updateCart();
    }

});



updateCart();





document.querySelectorAll(".product-slider").forEach(slider => {
    const track = slider.querySelector(".slider-track");
    const prev = slider.querySelector(".slider-prev");
    const next = slider.querySelector(".slider-next");

    const cards = [...track.children];
    const count = cards.length;

    cards.forEach(card => {
        track.appendChild(card.cloneNode(true));
    });

    let index = 0;
    let step = 0;

    function updateStep() {
        step = cards[0].getBoundingClientRect().width +
            parseFloat(getComputedStyle(track).gap);
    }

    function move() {
        track.style.transform = `translateX(${index * step}px)`;
    }

    next.addEventListener("click", () => {
        index++;
        move();

        if (index === count) {
            setTimeout(() => {
                track.style.transition = "none";
                index = 0;
                move();
                track.offsetHeight;
                track.style.transition = "transform 0.4s ease";
            }, 400);
        }
    });

    prev.addEventListener("click", () => {
        if (index === 0) {
            track.style.transition = "none";
            index = count;
            move();
            track.offsetHeight;
            track.style.transition = "transform 0.4s ease";
        }

        index--;
        move();
    });

    updateStep();

    window.addEventListener("resize", () => {
        updateStep();
        move();
    });
});

document.querySelectorAll(".product-tab").forEach(tab => {
    tab.addEventListener("click", () => {
        document.querySelectorAll(".product-tab").forEach(item => {
            item.classList.remove("active", "bg-primary", "text-white");
            item.classList.add("bg-white", "text-primary");
        });

        tab.classList.add("active", "bg-primary", "text-white");
        tab.classList.remove("bg-white", "text-primary");
    });
});


document.querySelectorAll(".product").forEach(tab => {
    tab.addEventListener("click", () => {
        document.querySelectorAll(".product").forEach(item => {
            item.classList.remove("active", "bg-primary", "text-white");
            item.classList.add("bg-white", "text-primary");
        });

        tab.classList.add("active", "bg-primary", "text-white");
        tab.classList.remove("bg-white", "text-primary");
    });
});


document.querySelectorAll(".store-carousel").forEach(carousel => {

    const inner = carousel.querySelector(".store-track-inner");
    const items = inner.querySelectorAll(".store-item");

    const next = carousel.querySelector(".store-next");
    const prev = carousel.querySelector(".store-prev");

    let index = 0;

    function getVisible() {
        if (window.innerWidth <= 576) return 1;
        if (window.innerWidth <= 768) return 2;
        return 5;
    }

    function move() {

        const visible = getVisible();
        const maxIndex = Math.max(0, items.length - visible);

        index = Math.min(index, maxIndex);

        const itemWidth = items[0].getBoundingClientRect().width;
        const gap = parseFloat(getComputedStyle(inner).gap);

        inner.style.transform = `translateX(${index * (itemWidth + gap)}px)`;
    }

    next.addEventListener("click", () => {
        const maxIndex = Math.max(0, items.length - getVisible());

        index = index >= maxIndex ? 0 : index + 1;

        move();
    });

    prev.addEventListener("click", () => {
        const maxIndex = Math.max(0, items.length - getVisible());

        index = index <= 0 ? maxIndex : index - 1;

        move();
    });

    window.addEventListener("resize", move);

});



