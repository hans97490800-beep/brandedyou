// =============================================
// SCROLL-BASED FADE-IN (Intersection Observer)
// =============================================
document.addEventListener('DOMContentLoaded', () => {
    const fadeElements = document.querySelectorAll('.fade-in');

    const fadeObserver = new IntersectionObserver((entries) => {
        entries.forEach((entry, index) => {
            if (entry.isIntersecting) {
                // Stagger the animations slightly
                setTimeout(() => {
                    entry.target.classList.add('visible');
                }, index * 100);
                fadeObserver.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    });

    fadeElements.forEach(el => fadeObserver.observe(el));

    // =============================================
    // NAVBAR SCROLL EFFECT
    // =============================================
    const navbar = document.getElementById('navbar');
    let lastScroll = 0;

    window.addEventListener('scroll', () => {
        const currentScroll = window.pageYOffset;

        if (currentScroll > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }

        lastScroll = currentScroll;
    });

    // =============================================
    // MOBILE NAVIGATION TOGGLE
    // =============================================
    const mobileToggle = document.getElementById('mobileToggle');
    const navLinks = document.getElementById('navLinks');

    if (mobileToggle && navLinks) {
        mobileToggle.addEventListener('click', () => {
            mobileToggle.classList.toggle('active');
            navLinks.classList.toggle('active');
        });

        // Close menu on link click
        navLinks.querySelectorAll('a').forEach(link => {
            link.addEventListener('click', () => {
                mobileToggle.classList.remove('active');
                navLinks.classList.remove('active');
            });
        });
    }

    // =============================================
    // COUNT-UP ANIMATION
    // =============================================
    const countElements = document.querySelectorAll('.result-number[data-target]');

    function animateCount(el) {
        const target = parseFloat(el.dataset.target);
        const duration = 2000;
        const startTime = performance.now();
        const isDecimal = target % 1 !== 0;

        function updateCount(currentTime) {
            const elapsed = currentTime - startTime;
            const progress = Math.min(elapsed / duration, 1);

            // Ease out cubic
            const eased = 1 - Math.pow(1 - progress, 3);
            const current = eased * target;

            if (isDecimal) {
                el.textContent = current.toFixed(1);
            } else {
                el.textContent = Math.floor(current);
            }

            if (progress < 1) {
                requestAnimationFrame(updateCount);
            } else {
                el.textContent = isDecimal ? target.toFixed(1) : target;
            }
        }

        requestAnimationFrame(updateCount);
    }

    // Also animate result bars
    const resultBars = document.querySelectorAll('.result-bar-fill');

    const countObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                // Animate numbers
                const numberEl = entry.target.querySelector('.result-number[data-target]');
                if (numberEl) {
                    animateCount(numberEl);
                }

                // Animate bar
                const barEl = entry.target.querySelector('.result-bar-fill');
                if (barEl) {
                    setTimeout(() => barEl.classList.add('animate'), 300);
                }

                countObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.3 });

    document.querySelectorAll('.result-card').forEach(card => {
        countObserver.observe(card);
    });

    // =============================================
    // SMOOTH SCROLL FOR NAVIGATION
    // =============================================
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                const offsetTop = target.offsetTop - 80;
                window.scrollTo({
                    top: offsetTop,
                    behavior: 'smooth'
                });
            }
        });
    });

    // =============================================
    // FORM SUBMIT HANDLER
    // =============================================
    const contactForm = document.getElementById('contactForm');
    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();

            // Simple form validation feedback
            const btn = contactForm.querySelector('button[type="submit"]');
            const originalText = btn.innerHTML;

            btn.innerHTML = '✓ 신청이 완료되었습니다!';
            btn.style.background = 'linear-gradient(135deg, #22c55e, #16a34a)';
            btn.style.boxShadow = '0 4px 24px rgba(34, 197, 94, 0.3)';

            setTimeout(() => {
                btn.innerHTML = originalText;
                btn.style.background = '';
                btn.style.boxShadow = '';
                contactForm.reset();
            }, 3000);
        });
    }

    // =============================================
    // PARALLAX GLOW EFFECT ON MOUSE MOVE
    // =============================================
    const hero = document.getElementById('hero');
    if (hero) {
        hero.addEventListener('mousemove', (e) => {
            const rect = hero.getBoundingClientRect();
            const x = (e.clientX - rect.left) / rect.width - 0.5;
            const y = (e.clientY - rect.top) / rect.height - 0.5;

            const glow1 = hero.querySelector('.hero-glow-1');
            const glow2 = hero.querySelector('.hero-glow-2');

            if (glow1) {
                glow1.style.transform = `translate(${x * 30}px, ${y * 30}px)`;
            }
            if (glow2) {
                glow2.style.transform = `translate(${x * -20}px, ${y * -20}px)`;
            }
        });
    }
});
