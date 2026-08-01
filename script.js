// Smooth scrolling for navigation

document.querySelectorAll('a[href^="#"]').forEach(anchor => {

    anchor.addEventListener('click', function (e) {

        e.preventDefault();

        document.querySelector(this.getAttribute('href')).scrollIntoView({

            behavior: 'smooth'

        });

    });

});

// Navbar shadow while scrolling

window.addEventListener("scroll", function () {

    const nav = document.querySelector(".navbar");

    if (window.scrollY > 50) {

        nav.style.boxShadow = "0 5px 20px rgba(0,0,0,0.4)";

    } else {

        nav.style.boxShadow = "none";

    }

});