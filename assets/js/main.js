/**
 * HappyMindsAI - Main JavaScript
 * Production-Ready Enterprise Application
 */

(function() {
    'use strict';

    // ============================================
    // Utility Functions
    // ============================================

    const $ = (selector) => document.querySelector(selector);
    const $$ = (selector) => document.querySelectorAll(selector);

    // ============================================
    // Header Scroll Effect
    // ============================================

    function initHeaderScroll() {
        const header = $('.header');
        if (!header) return;

        window.addEventListener('scroll', () => {
            if (window.scrollY > 50) {
                header.classList.add('scrolled');
            } else {
                header.classList.remove('scrolled');
            }
        });
    }

    // ============================================
    // Mobile Menu Toggle
    // ============================================

    function initMobileMenu() {
        const toggle = $('.mobile-menu-toggle');
        const nav = $('.nav');

        if (!toggle || !nav) return;

        toggle.addEventListener('click', () => {
            nav.classList.toggle('active');
            const isOpen = nav.classList.contains('active');
            toggle.innerHTML = isOpen ? '✕' : '☰';
        });

        // Close menu when clicking nav links
        $$('.nav a').forEach(link => {
            link.addEventListener('click', () => {
                nav.classList.remove('active');
                toggle.innerHTML = '☰';
            });
        });

        // Close menu when clicking outside
        document.addEventListener('click', (e) => {
            if (!nav.contains(e.target) && !toggle.contains(e.target)) {
                nav.classList.remove('active');
                toggle.innerHTML = '☰';
            }
        });
    }

    // ============================================
    // Smooth Scroll
    // ============================================

    function initSmoothScroll() {
        $$('a[href^="#"]').forEach(anchor => {
            anchor.addEventListener('click', function(e) {
                const href = this.getAttribute('href');
                if (href === '#') return;

                e.preventDefault();
                const target = $(href);

                if (target) {
                    const headerHeight = $('.header')?.offsetHeight || 0;
                    const targetPosition = target.offsetTop - headerHeight;

                    window.scrollTo({
                        top: targetPosition,
                        behavior: 'smooth'
                    });
                }
            });
        });
    }

    // ============================================
    // Reveal on Scroll Animation
    // ============================================

    function initScrollReveal() {
        const reveals = $$('.reveal');
        if (!reveals.length) return;

        const revealObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('active');
                }
            });
        }, {
            threshold: 0.1,
            rootMargin: '0px 0px -100px 0px'
        });

        reveals.forEach(element => {
            revealObserver.observe(element);
        });
    }

    // ============================================
    // Active Navigation Highlighting
    // ============================================

    function initActiveNav() {
        const sections = $$('section[id]');
        const navLinks = $$('.nav a');

        if (!sections.length || !navLinks.length) return;

        window.addEventListener('scroll', () => {
            let current = '';
            const scrollPosition = window.scrollY + 200;

            sections.forEach(section => {
                const sectionTop = section.offsetTop;
                const sectionHeight = section.offsetHeight;

                if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
                    current = section.getAttribute('id');
                }
            });

            navLinks.forEach(link => {
                link.classList.remove('active');
                if (link.getAttribute('href') === `#${current}`) {
                    link.classList.add('active');
                }
            });
        });
    }

    // ============================================
    // Counter Animation
    // ============================================

    function animateCounter(element, target, duration = 2000) {
        const start = 0;
        const increment = target / (duration / 16);
        let current = start;

        const timer = setInterval(() => {
            current += increment;
            if (current >= target) {
                element.textContent = target.toLocaleString();
                clearInterval(timer);
            } else {
                element.textContent = Math.floor(current).toLocaleString();
            }
        }, 16);
    }

    function initCounters() {
        const counters = $$('[data-counter]');
        if (!counters.length) return;

        const counterObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting && !entry.target.classList.contains('counted')) {
                    const target = parseInt(entry.target.getAttribute('data-counter'));
                    animateCounter(entry.target, target);
                    entry.target.classList.add('counted');
                }
            });
        }, {
            threshold: 0.5
        });

        counters.forEach(counter => {
            counterObserver.observe(counter);
        });
    }

    // ============================================
    // Form Validation & Submission
    // ============================================

    function initForms() {
        const forms = $$('form[data-ajax]');

        forms.forEach(form => {
            form.addEventListener('submit', async (e) => {
                e.preventDefault();

                const formData = new FormData(form);
                const data = Object.fromEntries(formData);

                // Show loading state
                const submitBtn = form.querySelector('button[type="submit"]');
                const originalText = submitBtn.textContent;
                submitBtn.textContent = 'Sending...';
                submitBtn.disabled = true;

                try {
                    // Simulate API call (replace with actual endpoint)
                    await new Promise(resolve => setTimeout(resolve, 1500));

                    // Success
                    showNotification('Thank you! We will get back to you soon.', 'success');
                    form.reset();
                } catch (error) {
                    // Error
                    showNotification('Something went wrong. Please try again.', 'error');
                } finally {
                    submitBtn.textContent = originalText;
                    submitBtn.disabled = false;
                }
            });
        });
    }

    // ============================================
    // Notification System
    // ============================================

    function showNotification(message, type = 'info') {
        // Remove existing notifications
        const existing = $('.notification');
        if (existing) existing.remove();

        // Create notification
        const notification = document.createElement('div');
        notification.className = `notification notification-${type}`;
        notification.innerHTML = `
            <div class="notification-content">
                <span>${message}</span>
                <button class="notification-close">&times;</button>
            </div>
        `;

        // Add styles if not already present
        if (!$('#notification-styles')) {
            const styles = document.createElement('style');
            styles.id = 'notification-styles';
            styles.textContent = `
                .notification {
                    position: fixed;
                    top: 100px;
                    right: 20px;
                    background: white;
                    padding: 1rem 1.5rem;
                    border-radius: 0.5rem;
                    box-shadow: 0 10px 25px rgba(0,0,0,0.15);
                    z-index: 10000;
                    animation: slideIn 0.3s ease;
                }
                .notification-success {
                    border-left: 4px solid #10B981;
                }
                .notification-error {
                    border-left: 4px solid #EF4444;
                }
                .notification-content {
                    display: flex;
                    align-items: center;
                    gap: 1rem;
                }
                .notification-close {
                    background: none;
                    border: none;
                    font-size: 1.5rem;
                    cursor: pointer;
                    color: #6B7280;
                }
                @keyframes slideIn {
                    from {
                        transform: translateX(400px);
                        opacity: 0;
                    }
                    to {
                        transform: translateX(0);
                        opacity: 1;
                    }
                }
            `;
            document.head.appendChild(styles);
        }

        document.body.appendChild(notification);

        // Close button
        notification.querySelector('.notification-close').addEventListener('click', () => {
            notification.remove();
        });

        // Auto remove after 5 seconds
        setTimeout(() => {
            notification.remove();
        }, 5000);
    }

    // ============================================
    // Parallax Effect (Optional)
    // ============================================

    function initParallax() {
        const parallaxElements = $$('[data-parallax]');
        if (!parallaxElements.length) return;

        window.addEventListener('scroll', () => {
            const scrolled = window.scrollY;

            parallaxElements.forEach(element => {
                const speed = element.getAttribute('data-parallax') || 0.5;
                const yPos = -(scrolled * speed);
                element.style.transform = `translateY(${yPos}px)`;
            });
        });
    }

    // ============================================
    // Loading Screen
    // ============================================

    function hideLoader() {
        const loader = $('.page-loader');
        if (loader) {
            setTimeout(() => {
                loader.style.opacity = '0';
                setTimeout(() => {
                    loader.style.display = 'none';
                }, 300);
            }, 500);
        }
    }

    // ============================================
    // Initialize All Functions
    // ============================================

    function init() {
        // Initialize components
        initHeaderScroll();
        initMobileMenu();
        initSmoothScroll();
        initScrollReveal();
        initActiveNav();
        initCounters();
        initForms();
        initParallax();

        // Hide loader
        hideLoader();

        // Log initialization
        console.log('✨ HappyMindsAI - Enterprise Application Initialized');
    }

    // ============================================
    // DOM Ready
    // ============================================

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
    } else {
        init();
    }

    // ============================================
    // Window Resize Handler
    // ============================================

    let resizeTimer;
    window.addEventListener('resize', () => {
        clearTimeout(resizeTimer);
        resizeTimer = setTimeout(() => {
            // Handle resize events here
            console.log('Window resized');
        }, 250);
    });

    // ============================================
    // Export functions for external use
    // ============================================

    window.HappyMindsAI = {
        showNotification,
        animateCounter
    };

})();
