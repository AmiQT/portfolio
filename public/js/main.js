document.addEventListener('DOMContentLoaded', () => {
    // Fade-in-on-scroll (legacy)
    const fadeInScrolls = document.querySelectorAll('.fade-in-scroll');
    if (fadeInScrolls.length > 0) {
        const legacyObserver = new IntersectionObserver(entries => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('visible');
                    legacyObserver.unobserve(entry.target);
                }
            });
        }, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });
        fadeInScrolls.forEach(el => legacyObserver.observe(el));
    }

    // Fade-up observer
    const fadeUps = document.querySelectorAll('.fade-up');
    if (fadeUps.length > 0) {
        const fadeUpObserver = new IntersectionObserver(entries => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('in-view');
                    fadeUpObserver.unobserve(entry.target);
                }
            });
        }, { threshold: 0.08, rootMargin: '0px 0px -30px 0px' });
        fadeUps.forEach(el => fadeUpObserver.observe(el));
    }

    // Stats counter
    document.querySelectorAll('[data-counter]').forEach(el => {
        const target = parseInt(el.dataset.counter, 10);
        if (Number.isNaN(target)) return;
        let current = 0;
        const step = Math.ceil(target / 25);
        const timer = setInterval(() => {
            current = Math.min(current + step, target);
            el.textContent = current;
            if (current >= target) clearInterval(timer);
        }, 40);
    });

    // Smooth scrolling for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            const href = this.getAttribute('href');
            if (!href || href === '#') return;
            const target = document.querySelector(href);
            if (target) {
                e.preventDefault();
                target.scrollIntoView({ behavior: 'smooth', block: 'start' });
                history.pushState(null, null, href);
                target.setAttribute('tabindex', '-1');
                target.focus();
            }
        });
    });
});
