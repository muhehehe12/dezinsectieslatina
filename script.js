document.addEventListener('DOMContentLoaded', () => {

    // 1. Structural Load Animation Control Sequencer
    const preloader = document.getElementById('preloader');
    const whatsappBtn = document.getElementById('whatsapp-sticky');

    window.addEventListener('load', () => {
        setTimeout(() => {
            if (preloader) {
                preloader.style.opacity = '0';
                setTimeout(() => {
                    preloader.style.display = 'none';
                    
                    // Controlled fade-in for the minimalist contact hub
                    if (whatsappBtn) {
                        whatsappBtn.classList.add('is-visible');
                    }
                }, 800);
            }
        }, 600);
    });

    // 2. Dynamic Scroll-Driven Navigation Interface Modification
    const mainNav = document.getElementById('main-nav');
    
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            mainNav.classList.add('scrolled');
        } else {
            mainNav.classList.remove('scrolled');
        }
    });

    // 3. Performance-Optimized Structural Reveal Implementation
    const revealElements = document.querySelectorAll('.scroll-reveal');
    
    const revealObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('is-visible');
                observer.unobserve(entry.target); // Execution limits reached target context is preserved
            }
        });
    }, {
        threshold: 0.05,
        rootMargin: '0px 0px -40px 0px'
    });

    revealElements.forEach(element => {
        revealObserver.observe(element);
    });

    // 4. Native Enterprise Class Switching for Dual Languages
    const bodyElement = document.body;
    const btnEn = document.getElementById('btn-en');
    const btnRo = document.getElementById('btn-ro');

    if (btnEn && btnRo) {
        btnEn.addEventListener('click', () => {
            bodyElement.className = 'lang-en';
            btnEn.classList.add('active');
            btnRo.classList.remove('active');
        });

        btnRo.addEventListener('click', () => {
            bodyElement.className = 'lang-ro';
            btnEn.classList.remove('active');
            btnRo.classList.add('active');
        });
    }
});
