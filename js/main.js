// main.js - WITHOUT any slider initialization
document.addEventListener('DOMContentLoaded', function() {
    console.log('Phonetic Group main.js loaded');
    
    // Only initialize animations and other features
    initializeAnimations();
    initializeForms();
    initializeScrollEffects();
    initializeSmoothScrolling();
});

function initializeAnimations() {
    // GSAP Animations
    if (typeof gsap !== 'undefined') {
        // Header animation
        gsap.from('.site-header', {
            y: -30,
            opacity: 0,
            duration: 0.8,
            ease: 'power2.out'
        });
        
        // Home page animations (only if not on slider elements)
        if (document.querySelector('.hero-title')) {
            gsap.from('.hero-title', {
                y: 20,
                opacity: 0,
                duration: 0.9,
                delay: 0.2
            });
            
            gsap.from('.hero-sub', {
                y: 20,
                opacity: 0,
                duration: 0.9,
                delay: 0.3
            });
            
            gsap.from('.hero-cta', {
                y: 20,
                opacity: 0,
                duration: 0.9,
                delay: 0.4
            });
        }
    }

    // Fade-up elements on scroll
    const fadeElements = document.querySelectorAll('.fade-up');
    if (fadeElements.length > 0) {
        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        entry.target.classList.add('show');
                    }
                });
            },
            { threshold: 0.1 }
        );

        fadeElements.forEach(el => observer.observe(el));
    }
}

function initializeForms() {
    // Contact form handler
    const form = document.querySelector('.contact-form');
    if (form) {
        form.addEventListener('submit', function(e) {
            e.preventDefault();
            const btn = this.querySelector('button[type="submit"]');
            const originalText = btn.textContent;
            
            btn.disabled = true;
            btn.textContent = 'Sending...';
            
            setTimeout(() => {
                btn.textContent = 'Message Sent!';
                setTimeout(() => {
                    btn.textContent = originalText;
                    btn.disabled = false;
                    form.reset();
                }, 3000);
            }, 1500);
        });
    }
}

function initializeScrollEffects() {
    // Header scroll effect
    window.addEventListener('scroll', function() {
        const header = document.querySelector('.site-header');
        if (header) {
            if (window.scrollY > 50) {
                header.style.boxShadow = '0 5px 20px rgba(0, 0, 0, 0.1)';
                header.style.padding = '10px 0';
            } else {
                header.style.boxShadow = '0 5px 20px rgba(0, 0, 0, 0.05)';
                header.style.padding = '15px 0';
            }
        }
    });
}

function initializeSmoothScrolling() {
    // Smooth scrolling for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            const href = this.getAttribute('href');
            if (href === '#') return;
            
            const target = document.querySelector(href);
            if (target) {
                e.preventDefault();
                const headerHeight = document.querySelector('.site-header')?.offsetHeight || 0;
                const targetPosition = target.offsetTop - headerHeight - 20;
                
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });
}