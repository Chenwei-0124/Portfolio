
// ========================================
// 1. MOBILE NAVIGATION
// ========================================

const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

menuToggle.addEventListener("click", function () {

    navLinks.classList.toggle("open");

    const isOpen = navLinks.classList.contains("open");

    menuToggle.setAttribute("aria-expanded", isOpen);

    menuToggle.textContent = isOpen ? "✕" : "☰";

});


// Close menu after clicking a navigation link

const navigationLinks = document.querySelectorAll(".nav-link");

navigationLinks.forEach(function (link) {

    link.addEventListener("click", function () {

        navLinks.classList.remove("open");

        menuToggle.textContent = "☰";

        menuToggle.setAttribute("aria-expanded", "false");

    });

});


// ========================================
// 2. AUTOMATIC FOOTER YEAR
// ========================================

const currentYear = document.getElementById("currentYear");

currentYear.textContent = new Date().getFullYear();


// ========================================
// 3. SCROLL REVEAL ANIMATION
// ========================================

// Select the sections and cards

const revealElements = document.querySelectorAll(
    ".section-heading, .glass-card, .timeline-item, .contact-card"
);


// Add reveal class

revealElements.forEach(function (element) {

    element.classList.add("reveal");

});


// Detect when elements enter the screen

const revealObserver = new IntersectionObserver(

    function (entries, observer) {

        entries.forEach(function (entry) {

            if (entry.isIntersecting) {

                entry.target.classList.add("show");

                observer.unobserve(entry.target);

            }

        });

    },

    {
        threshold: 0.12
    }

);


// Observe each element

revealElements.forEach(function (element) {

    revealObserver.observe(element);

});

// 
// 3. SCROLL REVEAL ANIMATION - show linearly every time//
// const revealElements = document.querySelectorAll(
//     ".section-heading, .glass-card, .timeline-item, .contact-card"
// );

// revealElements.forEach(function (element) {
//     element.classList.add("reveal");
// });

// const revealObserver = new IntersectionObserver(
//     function (entries) {
//         entries.forEach(function (entry) {

//             if (entry.isIntersecting) {
//                 entry.target.classList.add("show");
//             } else {
//                 entry.target.classList.remove("show");
//             }

//         });
//     },
//     { threshold: 0.12 }
// );

// revealElements.forEach(function (element) {
//     revealObserver.observe(element);
// });


// ========================================
// 4. ACTIVE NAVIGATION LINK
// ========================================

const sections = document.querySelectorAll("main section[id]");

const activeObserver = new IntersectionObserver(

    function (entries) {

        entries.forEach(function (entry) {

            if (entry.isIntersecting) {

                const currentId = entry.target.getAttribute("id");

                navigationLinks.forEach(function (link) {

                    link.classList.remove("active");

                    if (link.getAttribute("href") === "#" + currentId) {

                        link.classList.add("active");

                    }

                });

            }

        });

    },

    {
        rootMargin: "-35% 0px -55% 0px"
    }

);


sections.forEach(function (section) {

    activeObserver.observe(section);

});
