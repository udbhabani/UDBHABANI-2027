// THREE ABOUT MENU SECTIONS

const menuButtons = document.querySelectorAll(".menu-btn");
const panels = document.querySelectorAll(".about-panel");

menuButtons.forEach(button => {
    button.addEventListener("click", () => {

        menuButtons.forEach(btn =>
            btn.classList.remove("active")
        );

        panels.forEach(panel =>
            panel.classList.remove("active")
        );

        button.classList.add("active");

        const target = document.getElementById(
            button.dataset.section
        );

        if (target) {
            target.classList.add("active");
        }
    });
});


// DEPARTMENT PHOTO SLIDESHOW

const slides = document.querySelectorAll(".slide");
const dotsContainer = document.querySelector(".slide-dots");
const slideshow = document.querySelector(".slideshow");

let currentSlide = 0;
let autoPlay;
let touchStartX = 0;

const reducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
).matches;


// CREATE DOTS

slides.forEach((slide, index) => {

    const dot = document.createElement("button");

    dot.className = "dot";
    dot.setAttribute("aria-label", `Go to photo ${index + 1}`);

    dot.addEventListener("click", () => {
        showSlide(index);
        restartAutoPlay();
    });

    dotsContainer.appendChild(dot);
});

const dots = document.querySelectorAll(".dot");


// DISPLAY SELECTED PHOTO

function showSlide(index) {

    currentSlide = (index + slides.length) % slides.length;

    slides.forEach((slide, i) => {
        slide.classList.toggle("active", i === currentSlide);
    });

    dots.forEach((dot, i) => {
        dot.classList.toggle("active", i === currentSlide);
    });
}


// AUTOMATIC SLIDESHOW

function startAutoPlay() {

    clearInterval(autoPlay);

    if (!reducedMotion) {
        autoPlay = setInterval(() => {
            showSlide(currentSlide + 1);
        }, 4500);
    }
}

function restartAutoPlay() {
    startAutoPlay();
}


// NEXT AND PREVIOUS BUTTONS

document.querySelector(".next").addEventListener("click", () => {
    showSlide(currentSlide + 1);
    restartAutoPlay();
});

document.querySelector(".prev").addEventListener("click", () => {
    showSlide(currentSlide - 1);
    restartAutoPlay();
});


// MOBILE SWIPE

slideshow.addEventListener("touchstart", event => {
    touchStartX = event.changedTouches[0].screenX;
}, { passive: true });

slideshow.addEventListener("touchend", event => {

    const touchEndX = event.changedTouches[0].screenX;
    const difference = touchStartX - touchEndX;

    if (Math.abs(difference) > 45) {

        if (difference > 0) {
            showSlide(currentSlide + 1);
        } else {
            showSlide(currentSlide - 1);
        }

        restartAutoPlay();
    }

}, { passive: true });


// INITIALIZE

showSlide(0);
startAutoPlay();
document.getElementById("exploreUdbhabani")
    ?.addEventListener("click", function () {

        const tab = document.querySelector(
            '.menu-btn[data-section="udbhabani"]'
        );

        if (tab) {
            tab.click();

            document.querySelector(".about-layout")
                ?.scrollIntoView({
                    behavior: "smooth",
                    block: "start"
                });
        }
    });