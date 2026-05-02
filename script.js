const hamburger = document.getElementById('hamburger');
const navMenu = document.getElementById('navMenu');
hamburger.addEventListener('click', () => {
    navMenu.classList.toggle('active');
});
const tickerContent = document.getElementById('tickerContent');
function pauseTicker() { tickerContent.classList.add('paused'); }
function resumeTicker() { tickerContent.classList.remove('paused'); }
tickerContent.addEventListener('mouseenter', pauseTicker);
tickerContent.addEventListener('mouseleave', resumeTicker);
tickerContent.addEventListener('touchstart', (e) => {
    e.preventDefault();
    pauseTicker();
}, {passive: false});
tickerContent.addEventListener('touchend', (e) => {
    e.preventDefault();
    resumeTicker();
});
window.addEventListener('scroll', () => {
    const sections = document.querySelectorAll('section');
    const navLinks = document.querySelectorAll('.nav-menu a');
    let current = '';
    sections.forEach(section => {
        const sectionTop = section.offsetTop - 100;
        if (window.scrollY >= sectionTop) {
            current = section.getAttribute('id');
        }
    });
    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href').includes(current)) {
            link.classList.add('active');
        }
    });
});
