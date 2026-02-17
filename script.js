/**
 * NeoKinesis Website JavaScript
 * Contains all interactive features for the website
 */

document.addEventListener('DOMContentLoaded', function() {
    // Initialize all features
    initPageLoadAnimation();
    initNavbar();
    initSmoothScrolling();
    initScrollAnimations();
    initScrollToTop();
    initCounterAnimation();
    initParallaxEffect();
    initContactForm();
    initProductCardEffects();
});

/**
 * 1. Page Load Animation
 * Fade in the entire page when it loads
 */
function initPageLoadAnimation() {
    document.body.style.opacity = '0';
    document.body.style.transition = 'opacity 0.5s ease';
    
    // Small delay to ensure DOM is ready
    setTimeout(() => {
        document.body.style.opacity = '1';
    }, 100);
}

/**
 * 2. Navbar Scroll Effect
 * Add class to navbar when scrolled past hero section
 */
function initNavbar() {
    const navbar = document.querySelector('.navbar');
    const heroSection = document.querySelector('.hero');
    
    if (!navbar || !heroSection) return;
    
    const heroBottom = heroSection.offsetHeight;
    
    window.addEventListener('scroll', function() {
        const scrollY = window.scrollY || window.pageYOffset;
        
        if (scrollY > heroBottom * 0.5) {
            navbar.classList.add('navbar-scrolled');
        } else {
            navbar.classList.remove('navbar-scrolled');
        }
    });
    
    // Mobile menu close on link click
    const navLinks = document.querySelectorAll('.nav-link');
    const navbarCollapse = document.querySelector('.navbar-collapse');
    const navbarToggler = document.querySelector('.navbar-toggler');
    
    navLinks.forEach(link => {
        link.addEventListener('click', function() {
            if (navbarCollapse && navbarCollapse.classList.contains('show')) {
                navbarCollapse.classList.remove('show');
                if (navbarToggler) {
                    navbarToggler.setAttribute('aria-expanded', 'false');
                }
            }
        });
    });
}

/**
 * 3. Smooth Scrolling
 * Enhance navigation links with smooth scroll behavior
 */
function initSmoothScrolling() {
    const links = document.querySelectorAll('a[href^="#"]');
    
    links.forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            
            // Skip if href is just "#"
            if (href === '#' || !href) return;
            
            const target = document.querySelector(href);
            
            if (target) {
                e.preventDefault();
                const headerOffset = 80;
                const elementPosition = target.getBoundingClientRect().top;
                const offsetPosition = elementPosition + window.pageYOffset - headerOffset;
                
                window.scrollTo({
                    top: offsetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });
}

/**
 * 4. Scroll Animations
 * Add intersection observer to trigger fade-in animations on sections
 */
function initScrollAnimations() {
    // Check if Intersection Observer is supported
    if (!('IntersectionObserver' in window)) {
        // Fallback: show all elements
        document.querySelectorAll('.about-card, .product-card, .benefit-card').forEach(el => {
            el.style.opacity = '1';
            el.style.transform = 'translateY(0)';
        });
        return;
    }
    
    // Create observer options
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.1
    };
    
    // Create animation observer
    const animationObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach((entry, index) => {
            if (entry.isIntersecting) {
                // Add delay based on index for staggered animation
                setTimeout(() => {
                    entry.target.classList.add('animate-in');
                }, index * 100);
                
                // Unobserve after animation is triggered
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);
    
    // Observe elements that should animate
    const animatedElements = document.querySelectorAll('.about-card, .product-card');
    
    animatedElements.forEach(el => {
        el.classList.add('fade-in-element');
        animationObserver.observe(el);
    });
    
    // Observe section titles
    const sectionTitles = document.querySelectorAll('.section-title');
    sectionTitles.forEach(title => {
        title.classList.add('fade-in-element');
        animationObserver.observe(title);
    });
    
    // Observe benefit cards
    const benefitCards = document.querySelectorAll('.benefit-card');
    benefitCards.forEach(card => {
        card.classList.add('fade-in-element');
        animationObserver.observe(card);
    });
}

/**
 * 5. Scroll to Top Button
 * Show/hide scroll-to-top button based on scroll position
 */
function initScrollToTop() {
    // Create scroll to top button
    const scrollBtn = document.createElement('button');
    scrollBtn.className = 'scroll-to-top';
    scrollBtn.innerHTML = '<i class="fas fa-arrow-up"></i>';
    scrollBtn.setAttribute('aria-label', 'Scroll to top');
    document.body.appendChild(scrollBtn);
    
    // Show/hide button based on scroll position
    window.addEventListener('scroll', function() {
        const scrollY = window.scrollY || window.pageYOffset;
        
        if (scrollY > 300) {
            scrollBtn.classList.add('visible');
        } else {
            scrollBtn.classList.remove('visible');
        }
    });
    
    // Scroll to top on button click
    scrollBtn.addEventListener('click', function() {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
}

/**
 * 6. Counter Animation
 * Animate numbers in the benefits section when visible
 */
function initCounterAnimation() {
    const benefitStats = document.querySelectorAll('.benefit-stat');
    
    if (!benefitStats.length) return;
    
    // Check if Intersection Observer is supported
    if (!('IntersectionObserver' in window)) {
        return;
    }
    
    const counterObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const stat = entry.target;
                const text = stat.textContent;
                
                // Extract percentage numbers
                const match = text.match(/(\d+)/);
                
                if (match) {
                    const targetNumber = parseInt(match[0]);
                    animateCounter(stat, targetNumber, text);
                }
                
                counterObserver.unobserve(stat);
            }
        });
    }, { threshold: 0.5 });
    
    benefitStats.forEach(stat => {
        counterObserver.observe(stat);
    });
}

/**
 * Animate a counter from 0 to target
 */
function animateCounter(element, target, originalText) {
    let current = 0;
    const increment = target / 50; // Animation duration / steps
    const duration = 2000; // 2 seconds
    const stepTime = duration / 50;
    
    const timer = setInterval(() => {
        current += increment;
        
        if (current >= target) {
            current = target;
            clearInterval(timer);
        }
        
        // Update text while preserving non-numeric characters
        const newText = originalText.replace(/\d+/, Math.round(current));
        element.textContent = newText;
    }, stepTime);
}

/**
 * 7. Parallax Effect
 * Subtle parallax on hero section
 */
function initParallaxEffect() {
    const hero = document.querySelector('.hero');
    
    if (!hero) return;
    
    // Skip on mobile for better performance
    if (window.innerWidth < 768) return;
    
    window.addEventListener('scroll', function() {
        const scrollY = window.scrollY || window.pageYOffset;
        
        // Apply parallax only when hero is in view
        if (scrollY < hero.offsetHeight) {
            const parallaxValue = scrollY * 0.3;
            hero.style.backgroundPositionY = parallaxValue + 'px';
        }
    });
}

/**
 * 8. Contact Form Handling
 * Add form submission handler with validation and success message
 */
function initContactForm() {
    const form = document.querySelector('.contact-form form');
    
    if (!form) return;
    
    form.addEventListener('submit', function(e) {
        e.preventDefault();
        
        // Get form fields
        const nameInput = form.querySelector('input[type="text"]:not([placeholder="Subject"])');
        const emailInput = form.querySelector('input[type="email"]');
        const subjectInput = form.querySelector('input[placeholder="Subject"]');
        const messageInput = form.querySelector('textarea');
        
        // Validate fields
        let isValid = true;
        
        // Clear previous error states
        form.querySelectorAll('.form-control').forEach(input => {
            input.classList.remove('error', 'success');
        });
        
        // Remove existing error messages
        form.querySelectorAll('.error-message').forEach(msg => msg.remove());
        
        // Validate name
        if (!nameInput || nameInput.value.trim() === '') {
            if (nameInput) {
                nameInput.classList.add('error');
                addErrorMessage(nameInput, 'Please enter your name');
            }
            isValid = false;
        } else if (nameInput) {
            nameInput.classList.add('success');
        }
        
        // Validate email
        if (!emailInput || !isValidEmail(emailInput.value)) {
            if (emailInput) {
                emailInput.classList.add('error');
                addErrorMessage(emailInput, 'Please enter a valid email');
            }
            isValid = false;
        } else if (emailInput) {
            emailInput.classList.add('success');
        }
        
        // Validate subject
        if (!subjectInput || subjectInput.value.trim() === '') {
            if (subjectInput) {
                subjectInput.classList.add('error');
                addErrorMessage(subjectInput, 'Please enter a subject');
            }
            isValid = false;
        } else if (subjectInput) {
            subjectInput.classList.add('success');
        }
        
        // Validate message
        if (!messageInput || messageInput.value.trim() === '') {
            if (messageInput) {
                messageInput.classList.add('error');
                addErrorMessage(messageInput, 'Please enter your message');
            }
            isValid = false;
        } else if (messageInput) {
            messageInput.classList.add('success');
        }
        
        // If form is valid, show success message
        if (isValid) {
            showSuccessMessage(form);
            
            // Reset form after successful submission
            setTimeout(() => {
                form.reset();
                form.querySelectorAll('.form-control').forEach(input => {
                    input.classList.remove('success');
                });
            }, 3000);
        }
    });
    
    // Real-time validation on blur
    const inputs = form.querySelectorAll('.form-control');
    inputs.forEach(input => {
        input.addEventListener('blur', function() {
            if (this.value.trim() === '') {
                this.classList.add('error');
                this.classList.remove('success');
            } else {
                this.classList.remove('error');
                this.classList.add('success');
            }
            
            // Special validation for email
            if (this.type === 'email' && !isValidEmail(this.value)) {
                this.classList.add('error');
                this.classList.remove('success');
            }
        });
        
        // Remove error on input
        input.addEventListener('input', function() {
            this.classList.remove('error');
        });
    });
}

/**
 * Validate email format
 */
function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

/**
 * Add error message below input
 */
function addErrorMessage(input, message) {
    const errorDiv = document.createElement('div');
    errorDiv.className = 'error-message';
    errorDiv.textContent = message;
    input.parentNode.appendChild(errorDiv);
}

/**
 * Show success message
 */
function showSuccessMessage(form) {
    // Remove existing success message if any
    const existingMessage = form.parentNode.querySelector('.form-success-message');
    if (existingMessage) {
        existingMessage.remove();
    }
    
    // Create success message
    const successDiv = document.createElement('div');
    successDiv.className = 'form-success-message show';
    successDiv.innerHTML = '<i class="fas fa-check-circle"></i> Thank you! Your message has been sent successfully. We will get back to you soon!';
    
    // Insert after the submit button
    const submitBtn = form.querySelector('.btn-contact');
    submitBtn.parentNode.insertBefore(successDiv, submitBtn.nextSibling);
    
    // Hide message after 5 seconds
    setTimeout(() => {
        successDiv.classList.remove('show');
    }, 5000);
}

/**
 * 9. Product Card Hover Enhancement
 * Add JS-based hover effects on product cards
 */
function initProductCardEffects() {
    const productCards = document.querySelectorAll('.product-card');
    
    if (!productCards.length) return;
    
    // Add 3D tilt effect on mouse move
    productCards.forEach(card => {
        card.addEventListener('mousemove', function(e) {
            const rect = this.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            
            const centerX = rect.width / 2;
            const centerY = rect.height / 2;
            
            const rotateX = (y - centerY) / 20;
            const rotateY = (centerX - x) / 20;
            
            this.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-10px)`;
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.transform = 'perspective(1000px) rotateX(0) rotateY(0) translateY(-10px)';
        });
    });
    
    // Add feature highlight animation on hover
    productCards.forEach(card => {
        const features = card.querySelectorAll('.product-features li');
        
        card.addEventListener('mouseenter', function() {
            features.forEach((feature, index) => {
                feature.style.opacity = '0';
                feature.style.transform = 'translateX(-20px)';
                feature.style.transition = 'all 0.3s ease';
                
                setTimeout(() => {
                    feature.style.opacity = '1';
                    feature.style.transform = 'translateX(0)';
                }, index * 100);
            });
        });
    });
}

// Export for potential module usage
if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
        initPageLoadAnimation,
        initNavbar,
        initSmoothScrolling,
        initScrollAnimations,
        initScrollToTop,
        initCounterAnimation,
        initParallaxEffect,
        initContactForm,
        initProductCardEffects
    };
}
