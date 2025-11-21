const burger = document.getElementById('burger');
const navLinks = document.getElementById('nav-links');
const links = document.querySelectorAll('#nav-links a');

// Toggle menu when burger is clicked
burger.addEventListener('click', () => {
    navLinks.classList.toggle('active');  // show/hide menu
    burger.classList.toggle('toggle');    // animate burger
});

// Close menu when a link is clicked
links.forEach(link => {
    link.addEventListener('click', () => {
        navLinks.classList.remove('active');
        burger.classList.remove('toggle');
    });
});
