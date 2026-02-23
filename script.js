document.addEventListener('DOMContentLoaded', () => {

    // ===========================
    // SCROLL FADE-IN ANIMATION
    // ===========================
    const fadeElements = document.querySelectorAll('.fade-in');
    const fadeObserver = new IntersectionObserver((entries) => {
        entries.forEach((entry, index) => {
            if (entry.isIntersecting) {
                setTimeout(() => entry.target.classList.add('visible'), index * 80);
                fadeObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });
    fadeElements.forEach(el => fadeObserver.observe(el));

    // ===========================
    // NAVBAR SCROLL EFFECT
    // ===========================
    const navbar = document.getElementById('navbar');
    window.addEventListener('scroll', () => {
        navbar.classList.toggle('scrolled', window.pageYOffset > 50);
    });

    // ===========================
    // MOBILE NAVIGATION
    // ===========================
    const mobileToggle = document.getElementById('mobileToggle');
    const navLinks = document.getElementById('navLinks');
    if (mobileToggle && navLinks) {
        mobileToggle.addEventListener('click', () => {
            mobileToggle.classList.toggle('active');
            navLinks.classList.toggle('active');
        });
        navLinks.querySelectorAll('a').forEach(link => {
            link.addEventListener('click', () => {
                mobileToggle.classList.remove('active');
                navLinks.classList.remove('active');
            });
        });
    }

    // ===========================
    // SMOOTH SCROLL
    // ===========================
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                const offsetTop = target.offsetTop - 80;
                window.scrollTo({ top: offsetTop, behavior: 'smooth' });
            }
        });
    });

    // ===========================
    // CRO: TRUST METRICS COUNT-UP
    // ===========================
    function animateCount(el) {
        const target = parseFloat(el.dataset.target);
        const duration = 2200;
        const startTime = performance.now();
        const isDecimal = target % 1 !== 0;

        function update(currentTime) {
            const elapsed = currentTime - startTime;
            const progress = Math.min(elapsed / duration, 1);
            const eased = 1 - Math.pow(1 - progress, 3);
            const current = eased * target;
            el.textContent = isDecimal ? current.toFixed(1) : Math.floor(current).toLocaleString();
            if (progress < 1) requestAnimationFrame(update);
            else el.textContent = isDecimal ? target.toFixed(1) : target.toLocaleString();
        }
        requestAnimationFrame(update);
    }

    const trustObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.querySelectorAll('.trust-number').forEach(el => animateCount(el));
                trustObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.3 });
    const trustGrid = document.querySelector('.trust-grid');
    if (trustGrid) trustObserver.observe(trustGrid);

    // ===========================
    // CRO: COUNTDOWN TIMER
    // Genuine urgency — end of month
    // ===========================
    function initCountdown() {
        const now = new Date();
        const endOfMonth = new Date(now.getFullYear(), now.getMonth() + 1, 0, 23, 59, 59);

        function updateTimer() {
            const now = new Date();
            const diff = endOfMonth - now;
            if (diff <= 0) return;

            const days = Math.floor(diff / (1000 * 60 * 60 * 24));
            const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
            const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
            const seconds = Math.floor((diff % (1000 * 60)) / 1000);

            document.getElementById('countDays').textContent = String(days).padStart(2, '0');
            document.getElementById('countHours').textContent = String(hours).padStart(2, '0');
            document.getElementById('countMinutes').textContent = String(minutes).padStart(2, '0');
            document.getElementById('countSeconds').textContent = String(seconds).padStart(2, '0');
        }

        updateTimer();
        setInterval(updateTimer, 1000);
    }
    initCountdown();

    // ===========================
    // CRO: CHECKLIST INTERACTION
    // Updates count and shows result
    // ===========================
    const checkInputs = document.querySelectorAll('.check-input');
    const checkCount = document.getElementById('checkCount');
    const checklistResult = document.getElementById('checklistResult');

    checkInputs.forEach(input => {
        input.addEventListener('change', () => {
            const count = document.querySelectorAll('.check-input:checked').length;
            if (checkCount) checkCount.textContent = count;
            if (checklistResult && count > 0) {
                checklistResult.style.display = 'block';
                checklistResult.classList.add('visible');
            } else if (checklistResult) {
                checklistResult.style.display = 'none';
            }
        });
    });
    // Initially hide result
    if (checklistResult) checklistResult.style.display = 'none';

    // ===========================
    // CRO: FAQ ACCORDION
    // ===========================
    document.querySelectorAll('.faq-question').forEach(button => {
        button.addEventListener('click', () => {
            const item = button.closest('.faq-item');
            const isActive = item.classList.contains('active');

            // Close all others
            document.querySelectorAll('.faq-item.active').forEach(active => {
                active.classList.remove('active');
            });

            // Toggle current
            if (!isActive) item.classList.add('active');
        });
    });

    // ===========================
    // CRO: STICKY CTA VISIBILITY
    // Show after scrolling past hero
    // ===========================
    const stickyCta = document.getElementById('stickyCta');
    const heroSection = document.getElementById('hero');
    if (stickyCta && heroSection) {
        window.addEventListener('scroll', () => {
            const heroBottom = heroSection.offsetTop + heroSection.offsetHeight;
            const contactSection = document.getElementById('contact');
            const contactTop = contactSection ? contactSection.offsetTop - window.innerHeight : Infinity;

            if (window.pageYOffset > heroBottom && window.pageYOffset < contactTop) {
                stickyCta.style.transform = 'translateY(0)';
                stickyCta.style.opacity = '1';
            } else {
                stickyCta.style.transform = 'translateY(100%)';
                stickyCta.style.opacity = '0';
            }
        });
        // Initially hidden
        stickyCta.style.transform = 'translateY(100%)';
        stickyCta.style.opacity = '0';
        stickyCta.style.transition = 'all 0.3s ease';
    }

    // ===========================
    // CRO: REAL-TIME VIEWER NUDGE
    // Simulated but realistic numbers
    // ===========================
    function updateViewerCounts() {
        document.querySelectorAll('.location-viewers').forEach(el => {
            const base = parseInt(el.textContent.match(/\d+/)) || 3;
            const variation = Math.floor(Math.random() * 5) - 2; // -2 to +2
            const newCount = Math.max(1, base + variation);
            el.textContent = `👀 현재 ${newCount}명이 보는 중`;
        });
    }
    setInterval(updateViewerCounts, 15000); // Update every 15s

    // ===========================
    // FORM SUBMIT HANDLER
    // ===========================
    const contactForm = document.getElementById('contactForm');
    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const btn = contactForm.querySelector('button[type="submit"]');
            const originalText = btn.innerHTML;

            btn.innerHTML = '✓ 신청이 완료되었습니다!';
            btn.style.background = 'linear-gradient(135deg, #22c55e, #16a34a)';
            btn.style.boxShadow = '0 4px 24px rgba(34, 197, 94, 0.3)';
            btn.disabled = true;

            setTimeout(() => {
                btn.innerHTML = originalText;
                btn.style.background = '';
                btn.style.boxShadow = '';
                btn.disabled = false;
                contactForm.reset();
            }, 3000);
        });
    }

});
