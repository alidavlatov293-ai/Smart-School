/* =========================
   SMART SCHOOL
   MAIN JAVASCRIPT
========================= */


// ELEMENTS

const pages = document.querySelectorAll(".page");

const navLinks = document.querySelectorAll("[data-page]");

const menuToggle = document.getElementById("menuToggle");

const navigation = document.getElementById("navLinks");

const header = document.querySelector(".header");


// 1. PAGE NAVIGATION

function showPage(pageName, updateHistory = true) {

    const selectedPage = document.getElementById(pageName);

    if (!selectedPage || !selectedPage.classList.contains("page")) {
        pageName = "home";
    }

    // Hide all pages

    pages.forEach(function(page) {

        page.classList.remove("active");

    });


    // Show selected page

    document.getElementById(pageName).classList.add("active");


    // Update navigation

    document.querySelectorAll(".nav-links a").forEach(function(link) {

        link.classList.remove("active-link");

        if (link.dataset.page === pageName) {

            link.classList.add("active-link");

        }

    });


    // Close mobile menu

    navigation.classList.remove("active");

    menuToggle.textContent = "☰";


    // Scroll to top

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });


    // Update browser URL

    if (updateHistory) {

        history.pushState(
            { page: pageName },
            "",
            "#" + pageName
        );

    }


    // Restart animations

    document.querySelectorAll(".reveal").forEach(function(element) {

        element.classList.remove("show");

    });

    setTimeout(function() {

        observeElements();

    }, 100);

}


// 2. NAVIGATION CLICK

navLinks.forEach(function(link) {

    link.addEventListener("click", function(event) {

        const pageName = link.dataset.page;

        if (!pageName) return;

        event.preventDefault();

        showPage(pageName);

    });

});


// 3. BROWSER BACK AND FORWARD

window.addEventListener("popstate", function() {

    const pageName = location.hash.replace("#", "") || "home";

    showPage(pageName, false);

});


// 4. MOBILE MENU

menuToggle.addEventListener("click", function() {

    navigation.classList.toggle("active");

    if (navigation.classList.contains("active")) {

        menuToggle.textContent = "✕";

    } else {

        menuToggle.textContent = "☰";

    }

});


// 5. NAVBAR SCROLL EFFECT

window.addEventListener("scroll", function() {

    if (window.scrollY > 50) {

        header.classList.add("scrolled");

    } else {

        header.classList.remove("scrolled");

    }

});


// 6. SCROLL REVEAL ANIMATION

const observer = new IntersectionObserver(function(entries) {

    entries.forEach(function(entry) {

        if (entry.isIntersecting) {

            entry.target.classList.add("show");

            observer.unobserve(entry.target);

        }

    });

}, {

    threshold: 0.12

});


function observeElements() {

    document.querySelectorAll(
        ".page.active .reveal:not(.show)"
    ).forEach(function(element) {

        observer.observe(element);

    });

}


// 7. CURRENT YEAR

document.getElementById("year").textContent =
    new Date().getFullYear();


// 8. INITIAL PAGE

const initialPage = location.hash.replace("#", "") || "home";

showPage(initialPage, false);


// 9. CONSOLE MESSAGE

console.log("SMART SCHOOL Website Loaded Successfully!");

console.log("Welcome to SMART SCHOOL!");