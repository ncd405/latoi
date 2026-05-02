document.addEventListener('DOMContentLoaded', function() {
    // Mobile menu
    const hamburger = document.getElementById('hamburger');
    const navMenu = document.getElementById('navMenu');
    if (hamburger && navMenu) {
        hamburger.addEventListener('click', function() {
            navMenu.classList.toggle('active');
        });
    }

    // Ticker pause on hover/touch
    const tickerContent = document.getElementById('tickerContent');
    if (tickerContent) {
        tickerContent.addEventListener('mouseenter', function() {
            tickerContent.classList.add('paused');
        });
        tickerContent.addEventListener('mouseleave', function() {
            tickerContent.classList.remove('paused');
        });
        // Touch events
        tickerContent.addEventListener('touchstart', function(e) {
            e.preventDefault();
            tickerContent.classList.add('paused');
        }, {passive: false});
        tickerContent.addEventListener('touchend', function(e) {
            e.preventDefault();
            tickerContent.classList.remove('paused');
        });
    }

    // Active nav on scroll
    window.addEventListener('scroll', function() {
        const sections = document.querySelectorAll('section');
        const navLinks = document.querySelectorAll('.nav-menu a');
        let current = '';
        sections.forEach(function(section) {
            const sectionTop = section.offsetTop - 100;
            if (window.scrollY >= sectionTop) {
                current = section.getAttribute('id');
            }
        });
        navLinks.forEach(function(link) {
            link.classList.remove('active');
            if (link.getAttribute('href').includes(current)) {
                link.classList.add('active');
            }
        });
    });
});
