/* ============================================
   CRIBBAGEBOARD SHOP - Main JavaScript
   ============================================ */

document.addEventListener('DOMContentLoaded', function() {
    // Initialize all functionality
    initMobileNav();
    initStickyHeader();
    initSmoothScroll();
    initScrollAnimations();
    initFormValidation();
});

/* ============================================
   MOBILE NAVIGATION
   ============================================ */
function initMobileNav() {
    const navToggle = document.getElementById('navToggle');
    const nav = document.getElementById('nav');
    const body = document.body;
    
    // Create overlay element
    const overlay = document.createElement('div');
    overlay.className = 'nav-overlay';
    body.appendChild(overlay);
    
    // Toggle menu
    navToggle.addEventListener('click', function() {
        this.classList.toggle('active');
        nav.classList.toggle('active');
        overlay.classList.toggle('active');
        body.style.overflow = nav.classList.contains('active') ? 'hidden' : '';
    });
    
    // Close menu on overlay click
    overlay.addEventListener('click', closeMenu);
    
    // Close menu on nav link click
    const navLinks = nav.querySelectorAll('.nav-link');
    navLinks.forEach(link => {
        link.addEventListener('click', closeMenu);
    });
    
    // Close menu on escape key
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape' && nav.classList.contains('active')) {
            closeMenu();
        }
    });
    
    function closeMenu() {
        navToggle.classList.remove('active');
        nav.classList.remove('active');
        overlay.classList.remove('active');
        body.style.overflow = '';
    }
}

/* ============================================
   STICKY HEADER
   ============================================ */
function initStickyHeader() {
    const header = document.getElementById('header');
    const scrollThreshold = 100;
    let ticking = false;
    
    window.addEventListener('scroll', function() {
        if (!ticking) {
            window.requestAnimationFrame(function() {
                if (window.scrollY > scrollThreshold) {
                    header.classList.add('scrolled');
                } else {
                    header.classList.remove('scrolled');
                }
                ticking = false;
            });
            ticking = true;
        }
    });
}

/* ============================================
   SMOOTH SCROLL
   ============================================ */
function initSmoothScroll() {
    const anchorLinks = document.querySelectorAll('a[href^="#"]');
    const headerHeight = parseInt(getComputedStyle(document.documentElement).getPropertyValue('--header-height')) || 80;
    
    anchorLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            
            if (href === '#') return;
            
            const target = document.querySelector(href);
            
            if (target) {
                e.preventDefault();
                
                const targetPosition = target.getBoundingClientRect().top + window.scrollY - headerHeight;
                
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });
}

/* ============================================
   SCROLL ANIMATIONS
   ============================================ */
function initScrollAnimations() {
    // Elements to animate
    const animateElements = document.querySelectorAll(
        '.section-header, .product-card, .feature, .wood-card, ' +
        '.story-image, .story-content, .testimonial-card, .process-step, ' +
        '.contact-info, .contact-form-wrapper'
    );
    
    // Add fade-in class to elements
    animateElements.forEach(el => {
        el.classList.add('fade-in');
    });
    
    // Create intersection observer
    const observerOptions = {
        root: null,
        rootMargin: '0px 0px -50px 0px',
        threshold: 0.1
    };
    
    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);
    
    // Observe all elements
    animateElements.forEach(el => {
        observer.observe(el);
    });
}

/* ============================================
   FORM VALIDATION
   ============================================ */
function initFormValidation() {
    const form = document.querySelector('.contact-form');
    
    if (!form) return;
    
    form.addEventListener('submit', function(e) {
        const name = form.querySelector('#name');
        const email = form.querySelector('#email');
        let isValid = true;
        
        // Clear previous errors
        clearErrors(form);
        
        // Validate name
        if (!name.value.trim()) {
            showError(name, 'Please enter your name');
            isValid = false;
        }
        
        // Validate email
        if (!email.value.trim()) {
            showError(email, 'Please enter your email');
            isValid = false;
        } else if (!isValidEmail(email.value)) {
            showError(email, 'Please enter a valid email');
            isValid = false;
        }
        
        if (!isValid) {
            e.preventDefault();
        }
    });
    
    function showError(input, message) {
        const formGroup = input.closest('.form-group');
        const error = document.createElement('span');
        error.className = 'form-error';
        error.textContent = message;
        error.style.cssText = 'color: #c53030; font-size: 0.8125rem; margin-top: 0.25rem;';
        formGroup.appendChild(error);
        input.style.borderColor = '#c53030';
    }
    
    function clearErrors(form) {
        const errors = form.querySelectorAll('.form-error');
        errors.forEach(error => error.remove());
        
        const inputs = form.querySelectorAll('input, select, textarea');
        inputs.forEach(input => {
            input.style.borderColor = '';
        });
    }
    
    function isValidEmail(email) {
        const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return re.test(email);
    }
}

/* ============================================
   WOOD SELECTION INTERACTION
   ============================================ */
document.addEventListener('DOMContentLoaded', function() {
    const woodCards = document.querySelectorAll('.wood-card');
    
    woodCards.forEach(card => {
        card.addEventListener('click', function() {
            // Remove selected from all
            woodCards.forEach(c => c.classList.remove('selected'));
            // Add selected to clicked
            this.classList.add('selected');
            
            // Update form if wood select exists
            const woodSelect = document.querySelector('#wood-type');
            if (woodSelect) {
                const woodType = this.dataset.wood;
                woodSelect.value = woodType;
            }
        });
    });
});
