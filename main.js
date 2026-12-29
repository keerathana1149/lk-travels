
// =====================================
// L.K. TRAVELS - MAIN JAVASCRIPT
// =====================================


// 1. MOBILE NAVIGATION MENU

const menuButton = document.querySelector(".menu");
const navigationLinks = document.querySelector(".links");

if (menuButton && navigationLinks) {

    menuButton.addEventListener("click", function () {

        const isOpen = navigationLinks.classList.toggle("active");

        menuButton.setAttribute(
            "aria-expanded",
            isOpen ? "true" : "false"
        );

        menuButton.textContent = isOpen ? "✕" : "☰";

    });


    // Close menu after clicking a navigation link

    const navLinks = navigationLinks.querySelectorAll("a");

    navLinks.forEach(function (link) {

        link.addEventListener("click", function () {

            navigationLinks.classList.remove("active");

            menuButton.setAttribute("aria-expanded", "false");

            menuButton.textContent = "☰";

        });

    });

}


// 2. AUTOMATIC FOOTER YEAR

const yearElement = document.getElementById("year");

if (yearElement) {

    yearElement.textContent = new Date().getFullYear();

}


// 3. CLOSE MOBILE MENU WHEN CLICKING OUTSIDE

document.addEventListener("click", function (event) {

    if (!menuButton || !navigationLinks) {
        return;
    }

    const clickedInsideMenu =
        menuButton.contains(event.target) ||
        navigationLinks.contains(event.target);

    if (!clickedInsideMenu) {

        navigationLinks.classList.remove("active");

        menuButton.setAttribute("aria-expanded", "false");

        menuButton.textContent = "☰";

    }

});


// 4. AUTOMATIC HERO IMAGE SLIDER

const heroSlides = document.querySelectorAll(".hero-slide");

if (heroSlides.length > 1) {

    let currentSlide = 0;

    setInterval(function () {

        heroSlides[currentSlide].classList.remove("active");

        currentSlide = (currentSlide + 1) % heroSlides.length;

        heroSlides[currentSlide].classList.add("active");

    }, 5000);

}


// END OF L.K. TRAVELS JAVASCRIPT
