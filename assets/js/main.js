/**
 * ResearchMind - Main JavaScript
 * Handles global interactions: Theme, RTL, Sticky Navbar, etc.
 */

document.addEventListener('DOMContentLoaded', function() {
    "use strict";

    // --- Theme Toggle (Dark Mode) ---
    const themeToggle = document.getElementById('theme-toggle');
    const currentTheme = localStorage.getItem('theme') || 'light';

    if (currentTheme === 'dark') {
        document.documentElement.setAttribute('data-theme', 'dark');
        updateThemeIcon(true);
    }

    if (themeToggle) {
        themeToggle.addEventListener('click', function() {
            let theme = document.documentElement.getAttribute('data-theme');
            if (theme === 'dark') {
                document.documentElement.setAttribute('data-theme', 'light');
                localStorage.setItem('theme', 'light');
                updateThemeIcon(false);
            } else {
                document.documentElement.setAttribute('data-theme', 'dark');
                localStorage.setItem('theme', 'dark');
                updateThemeIcon(true);
            }
        });
    }

    function updateThemeIcon(isDark) {
        if (!themeToggle) return;
        const icon = themeToggle.querySelector('i');
        if (!icon) return;
        if (isDark) {
            icon.classList.replace('bi-moon-stars', 'bi-sun');
        } else {
            icon.classList.replace('bi-sun', 'bi-moon-stars');
        }
    }

    // --- RTL Toggle ---
    const rtlToggle = document.getElementById('rtl-toggle');
    const currentDir = localStorage.getItem('dir') || 'ltr';

    if (rtlToggle && !rtlToggle.querySelector('.bi-arrow-left-right')) {
        rtlToggle.innerHTML = '<i class="bi bi-arrow-left-right"></i>';
    }

    if (currentDir === 'rtl') {
        document.documentElement.setAttribute('dir', 'rtl');
        loadRTLStyles();
    }

    if (rtlToggle) {
        rtlToggle.addEventListener('click', function() {
            let dir = document.documentElement.getAttribute('dir');
            if (dir === 'rtl') {
                document.documentElement.setAttribute('dir', 'ltr');
                localStorage.setItem('dir', 'ltr');
                unloadRTLStyles();
            } else {
                document.documentElement.setAttribute('dir', 'rtl');
                localStorage.setItem('dir', 'rtl');
                loadRTLStyles();
            }
        });
    }

    function loadRTLStyles() {
        if (!document.getElementById('bootstrap-rtl')) {
            const bootstrapRtl = document.createElement('link');
            bootstrapRtl.rel = 'stylesheet';
            bootstrapRtl.href = 'https://cdn.jsdelivr.net/npm/bootstrap@5.3.0/dist/css/bootstrap.rtl.min.css';
            bootstrapRtl.id = 'bootstrap-rtl';

            const customStylesheet = document.querySelector('link[href*="assets/css/style.css"]');
            if (customStylesheet) {
                document.head.insertBefore(bootstrapRtl, customStylesheet);
            } else {
                document.head.appendChild(bootstrapRtl);
            }
        }

        if (!document.getElementById('custom-rtl')) {
            const customRtl = document.createElement('link');
            customRtl.rel = 'stylesheet';
            customRtl.href = 'assets/css/rtl.css';
            customRtl.id = 'custom-rtl';
            document.head.appendChild(customRtl);
        }
    }

    function unloadRTLStyles() {
        document.getElementById('bootstrap-rtl')?.remove();
        document.getElementById('custom-rtl')?.remove();
    }

    // --- Sticky Navbar ---
    const navbar = document.querySelector('.navbar');
    if (navbar) {
        window.addEventListener('scroll', function() {
            if (window.scrollY > 50) {
                navbar.classList.add('sticky');
            } else {
                navbar.classList.remove('sticky');
            }
        });
    }

    // --- Form Validation (Simple) ---
    const forms = document.querySelectorAll('.needs-validation');
    Array.from(forms).forEach(form => {
        form.addEventListener('submit', event => {
            if (!form.checkValidity()) {
                event.preventDefault();
                event.stopPropagation();
            }
            form.classList.add('was-validated');
        }, false);
    });

    // --- Smooth Scroll ---
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth'
                });
            }
        });
    });

    // --- Back To Top ---
    const backToTopButton = document.getElementById('back-to-top');
    if (backToTopButton) {
        const toggleBackToTop = () => {
            if (window.scrollY > 280) {
                backToTopButton.classList.add('show');
            } else {
                backToTopButton.classList.remove('show');
            }
        };

        toggleBackToTop();
        window.addEventListener('scroll', toggleBackToTop);

        backToTopButton.addEventListener('click', () => {
            window.scrollTo({ top: 0, behavior: 'smooth' });
        });
    }

    // --- Global Scroll Reveal ---
    const revealCallback = (entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
            }
        });
    };

    const revealObserver = new IntersectionObserver(revealCallback, {
        threshold: 0.1
    });

    document.querySelectorAll('.reveal-up').forEach(el => {
        revealObserver.observe(el);
    });

    // --- Portfolio Filtering ---
    const filterButtons = document.querySelectorAll('[data-filter]');
    const portfolioItems = document.querySelectorAll('.portfolio-item');

    if (filterButtons.length > 0 && portfolioItems.length > 0) {
        filterButtons.forEach(button => {
            button.addEventListener('click', () => {
                const filter = button.getAttribute('data-filter');
                
                // Update button styles
                filterButtons.forEach(btn => {
                    btn.classList.remove('btn-primary', 'active');
                    btn.classList.add('btn-light');
                });
                button.classList.add('btn-primary', 'active');
                button.classList.remove('btn-light');

                // Filter items with animation
                portfolioItems.forEach((item, index) => {
                    if (filter === 'all' || item.getAttribute('data-category') === filter) {
                        item.classList.remove('d-none');
                        setTimeout(() => {
                            item.style.opacity = '1';
                            item.style.transform = 'translateY(0)';
                            item.style.transitionDelay = `${index * 0.1}s`;
                        }, 10);
                    } else {
                        item.style.opacity = '0';
                        item.style.transform = 'translateY(20px)';
                        item.style.transitionDelay = '0s';
                        setTimeout(() => {
                            item.classList.add('d-none');
                        }, 300);
                    }
                });
            });
        });
    }

});
