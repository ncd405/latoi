
function triggerNohu() {
    const ticker = document.getElementById('tickerContent');
    if (!ticker) return;

    ticker.classList.add('paused');

    const nohuSpan = document.createElement('span');
    nohuSpan.style.fontSize = '1.5em';
    nohuSpan.style.color = '#ffff00';
    nohuSpan.style.textShadow = '0 0 10px red';
    nohuSpan.textContent = '🐉 NỔ HŨ! RỒNG BAY LÊN! 🐉';
    ticker.prepend(nohuSpan);

    const dragon = document.createElement('div');
    dragon.textContent = '🐉';
    dragon.style.position = 'fixed';
    dragon.style.bottom = '60px';
    dragon.style.left = Math.random() * 80 + 10 + '%';
    dragon.style.fontSize = '4rem';
    dragon.style.transition = 'all 2s ease-out';
    dragon.style.opacity = '1';
    dragon.style.zIndex = '9999';
    dragon.style.pointerEvents = 'none';
    document.body.appendChild(dragon);

    requestAnimationFrame(() => {
        dragon.style.bottom = '80vh';
        dragon.style.opacity = '0';
        dragon.style.transform = 'scale(2)';
    });

    setTimeout(() => {
        dragon.remove();
        nohuSpan.remove();
        ticker.classList.remove('paused');
    }, 2500);
}
