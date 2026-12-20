const backToTopButton = document.createElement('button');
backToTopButton.id = 'back-to-top';
backToTopButton.type = 'button';
backToTopButton.setAttribute('aria-label', 'Back to top');
backToTopButton.className = 'fixed bottom-5 right-5 bg-[var(--primary-color)] text-white p-3 rounded-full shadow-lg hover:bg-[var(--button-hover)] transition-colors hidden';
backToTopButton.innerHTML = `
    <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 15l7-7 7 7"></path>
    </svg>
`;
document.body.appendChild(backToTopButton);

window.addEventListener('scroll', () => {
    backToTopButton.classList.toggle('hidden', window.scrollY <= 300);
}, { passive: true });

backToTopButton.addEventListener('click', () => {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
});
