// PanicCalm Website JavaScript
// Handles FAQ interactions, mobile menu, and smooth scrolling

document.addEventListener('DOMContentLoaded', function() {
    // Mobile Menu Toggle
    const mobileMenuBtn = document.querySelector('.mobile-menu-btn');
    const navLinks = document.querySelector('.nav-links');
    
    if (mobileMenuBtn && navLinks) {
        mobileMenuBtn.addEventListener('click', () => {
            mobileMenuBtn.classList.toggle('active');
            navLinks.classList.toggle('active');
            mobileMenuBtn.setAttribute('aria-expanded', 
                mobileMenuBtn.classList.contains('active'));
            
            // Prevent body scroll when menu is open
            document.body.style.overflow = navLinks.classList.contains('active') ? 'hidden' : '';
        });
        
        // Close menu when clicking a link
        navLinks.querySelectorAll('a').forEach(link => {
            link.addEventListener('click', () => {
                mobileMenuBtn.classList.remove('active');
                navLinks.classList.remove('active');
                mobileMenuBtn.setAttribute('aria-expanded', 'false');
                document.body.style.overflow = '';
            });
        });
    }

    // FAQ Accordion
    const faqItems = document.querySelectorAll('.faq-item');
    
    faqItems.forEach(item => {
        const question = item.querySelector('.faq-question');
        
        question.addEventListener('click', () => {
            // Close all other items
            faqItems.forEach(otherItem => {
                if (otherItem !== item && otherItem.classList.contains('active')) {
                    otherItem.classList.remove('active');
                }
            });
            
            // Toggle current item
            item.classList.toggle('active');
        });
    });

    // Smooth scroll for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                const navHeight = document.querySelector('.navbar').offsetHeight;
                const targetPosition = target.getBoundingClientRect().top + window.pageYOffset - navHeight - 20;
                
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });

    // Navbar background on scroll
    const navbar = document.querySelector('.navbar');
    let lastScroll = 0;

    window.addEventListener('scroll', () => {
        const currentScroll = window.pageYOffset;
        
        if (currentScroll > 50) {
            navbar.style.background = 'rgba(10, 10, 15, 0.95)';
        } else {
            navbar.style.background = 'rgba(10, 10, 15, 0.8)';
        }
        
        lastScroll = currentScroll;
    });

    // Intersection Observer for fade-in animations
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.1
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('fade-in-up');
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    // Observe elements for animation
    document.querySelectorAll('.feature-card, .step, .highlight-card, .support-card').forEach(el => {
        el.style.opacity = '0';
        observer.observe(el);
    });

    // Watch mockup animation enhancement
    const watchFox = document.querySelector('.watch-fox');
    if (watchFox) {
        const foxEmojis = ['🦊', '😊', '😌', '💚'];
        let currentFox = 0;
        
        setInterval(() => {
            watchFox.style.transform = 'scale(1.1)';
            setTimeout(() => {
                currentFox = (currentFox + 1) % foxEmojis.length;
                // Keep it as fox for consistency
                watchFox.style.transform = 'scale(1)';
            }, 200);
        }, 5000);
    }

    // Dynamic stress score animation
    const scoreFill = document.querySelector('.score-fill');
    const scoreValue = document.querySelector('.score-value');
    if (scoreFill && scoreValue) {
        const states = [
            { width: '30%', label: 'Relaxed', color: 'linear-gradient(90deg, #10b981, #34d399)' },
            { width: '45%', label: 'Balanced', color: 'linear-gradient(90deg, #4ecdc4, #3b82f6)' },
            { width: '60%', label: 'Elevated', color: 'linear-gradient(90deg, #f59e0b, #f97316)' },
            { width: '45%', label: 'Balanced', color: 'linear-gradient(90deg, #4ecdc4, #3b82f6)' }
        ];
        let currentState = 0;

        setInterval(() => {
            currentState = (currentState + 1) % states.length;
            scoreFill.style.width = states[currentState].width;
            scoreFill.style.background = states[currentState].color;
            scoreValue.textContent = states[currentState].label;
            scoreValue.style.color = states[currentState].color.includes('10b981') ? '#10b981' : 
                                     states[currentState].color.includes('4ecdc4') ? '#4ecdc4' : '#f59e0b';
        }, 4000);
    }

    // Handle window resize - close mobile menu if window becomes large
    window.addEventListener('resize', () => {
        if (window.innerWidth > 768) {
            const mobileMenuBtn = document.querySelector('.mobile-menu-btn');
            const navLinks = document.querySelector('.nav-links');
            if (mobileMenuBtn && navLinks) {
                mobileMenuBtn.classList.remove('active');
                navLinks.classList.remove('active');
                document.body.style.overflow = '';
            }
        }
    });

    // Touch-friendly: Add active states for touch devices
    if ('ontouchstart' in window) {
        document.querySelectorAll('.btn, .feature-card, .support-card, .faq-question, .dev-link').forEach(el => {
            el.addEventListener('touchstart', () => el.classList.add('touch-active'), { passive: true });
            el.addEventListener('touchend', () => el.classList.remove('touch-active'), { passive: true });
        });
    }

    console.log('PanicCalm website loaded successfully');
});
