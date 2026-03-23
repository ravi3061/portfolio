// ============================================
// DOM READY
// ============================================
document.addEventListener('DOMContentLoaded', () => {
    lucide.createIcons();
    initNav();
    initMobileMenu();
    initScrollReveal();
    initCounters();
    initCustomCursor();
    initTypingEffect();
});

// ============================================
// NAVIGATION — hide/show on scroll, active link
// ============================================
function initNav() {
    const nav = document.querySelector('.nav');
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.nav-link');
    let lastScroll = 0;
    let ticking = false;

    window.addEventListener('scroll', () => {
        if (!ticking) {
            window.requestAnimationFrame(() => {
                const currentScroll = window.scrollY;
                // Hide/show nav
                if (currentScroll > 600) {
                    nav.classList.toggle('hidden', currentScroll > lastScroll && currentScroll - lastScroll > 10);
                } else {
                    nav.classList.remove('hidden');
                }
                lastScroll = currentScroll;

                // Active section detection
                let current = '';
                sections.forEach(section => {
                    const top = section.offsetTop - 200;
                    if (currentScroll >= top) current = section.getAttribute('id');
                });
                navLinks.forEach(link => {
                    link.classList.remove('active');
                    if (link.getAttribute('href') === `#${current}`) link.classList.add('active');
                });
                ticking = false;
            });
            ticking = true;
        }
    });
}

// ============================================
// MOBILE MENU
// ============================================
function initMobileMenu() {
    const hamburger = document.querySelector('.hamburger');
    const mobileMenu = document.querySelector('.mobile-menu');
    const mobileLinks = document.querySelectorAll('.mobile-menu a');

    hamburger.addEventListener('click', () => {
        hamburger.classList.toggle('open');
        mobileMenu.classList.toggle('open');
        document.body.style.overflow = mobileMenu.classList.contains('open') ? 'hidden' : '';
    });

    mobileLinks.forEach(link => {
        link.addEventListener('click', () => {
            hamburger.classList.remove('open');
            mobileMenu.classList.remove('open');
            document.body.style.overflow = '';
        });
    });

    // Close on outside click
    mobileMenu.addEventListener('click', (e) => {
        if (e.target === mobileMenu) {
            hamburger.classList.remove('open');
            mobileMenu.classList.remove('open');
            document.body.style.overflow = '';
        }
    });
}

// ============================================
// SCROLL REVEAL — IntersectionObserver
// ============================================
function initScrollReveal() {
    const reveals = document.querySelectorAll('.reveal');
    const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry, i) => {
            if (entry.isIntersecting) {
                // Stagger siblings
                const parent = entry.target.parentElement;
                const siblings = parent ? Array.from(parent.querySelectorAll('.reveal')) : [];
                const idx = siblings.indexOf(entry.target);
                const delay = idx >= 0 ? idx * 100 : 0;
                setTimeout(() => {
                    entry.target.classList.add('visible');
                }, delay);
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });

    reveals.forEach(el => observer.observe(el));
}

// ============================================
// STAT COUNTERS — animated count-up
// ============================================
function initCounters() {
    const counters = document.querySelectorAll('[data-count]');
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const el = entry.target;
                const target = parseInt(el.getAttribute('data-count'));
                const suffix = el.getAttribute('data-suffix') || '';
                animateCount(el, 0, target, 1500, suffix);
                observer.unobserve(el);
            }
        });
    }, { threshold: 0.5 });

    counters.forEach(c => observer.observe(c));
}

function animateCount(el, start, end, duration, suffix) {
    const startTime = performance.now();
    function update(currentTime) {
        const elapsed = currentTime - startTime;
        const progress = Math.min(elapsed / duration, 1);
        // Ease out cubic
        const eased = 1 - Math.pow(1 - progress, 3);
        const current = Math.floor(start + (end - start) * eased);
        el.textContent = current + suffix;
        if (progress < 1) requestAnimationFrame(update);
    }
    requestAnimationFrame(update);
}

// ============================================
// CUSTOM CURSOR (desktop only)
// ============================================
function initCustomCursor() {
    if (window.matchMedia('(pointer: fine)').matches && window.innerWidth > 768) {
        const dot = document.querySelector('.cursor-dot');
        const ring = document.querySelector('.cursor-ring');
        if (!dot || !ring) return;

        document.addEventListener('mousemove', (e) => {
            dot.style.left = e.clientX - 4 + 'px';
            dot.style.top = e.clientY - 4 + 'px';
            ring.style.left = e.clientX - 16 + 'px';
            ring.style.top = e.clientY - 16 + 'px';
        });

        document.querySelectorAll('a, button, .btn, .project-card, .bento-card').forEach(el => {
            el.addEventListener('mouseenter', () => {
                ring.style.width = '48px';
                ring.style.height = '48px';
                ring.style.transform = 'translate(-20px, -20px)';
            });
            el.addEventListener('mouseleave', () => {
                ring.style.width = '32px';
                ring.style.height = '32px';
                ring.style.transform = 'translate(-12px, -12px)';
            });
        });
    }
}

// ============================================
// TERMINAL TYPING EFFECT
// ============================================
function initTypingEffect() {
    const typingEl = document.getElementById('typing-output');
    if (!typingEl) return;
    const lines = [
        '> Building tech for Bharat...',
        '> Launching Bhandara Tracker...',
        '> Securing the web...',
        '> ravi@dev:~$ ready_to_collaborate'
    ];
    let lineIdx = 0, charIdx = 0;

    function type() {
        if (lineIdx >= lines.length) {
            lineIdx = 0;
            typingEl.textContent = '';
        }
        if (charIdx <= lines[lineIdx].length) {
            typingEl.textContent = lines[lineIdx].substring(0, charIdx);
            charIdx++;
            setTimeout(type, 50);
        } else {
            charIdx = 0;
            lineIdx++;
            setTimeout(type, 1200);
        }
    }
    setTimeout(type, 1500);
}
