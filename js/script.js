document.addEventListener('DOMContentLoaded', () => {
    const themeToggle = document.getElementById('theme-toggle');
    const ctaBtn = document.getElementById('cta-btn');
    const message = document.getElementById('message');
    let clickCount = 0;

    // Toggle Dark/Light Mode
    themeToggle.addEventListener('click', () => {
        document.body.classList.toggle('dark-mode');
        const isDark = document.body.classList.contains('dark-mode');
        themeToggle.textContent = isDark ? 'Light Mode' : 'Dark Mode';
    });

    // Interactive Button Counter
    ctaBtn.addEventListener('click', () => {
        clickCount++;
        message.classList.remove('hidden');
        message.textContent = `Button clicked ${clickCount} ${clickCount === 1 ? 'time' : 'times'}!`;
    });
});