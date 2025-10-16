// animations-clean.js - Beautiful smooth animations for SMVEC IT Department Website
// This version provides stunning animations while maintaining perfect alignment

document.addEventListener('DOMContentLoaded', function() {
    console.log("Beautiful animations and interactive features loaded!");

    // --- SCROLL-TRIGGERED ANIMATIONS ---
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate');
                
                // Special handling for counter elements
                if (entry.target.classList.contains('counter')) {
                    animateCounter(entry.target);
                }
            }
        });
    }, observerOptions);

    // Observe all cards and sections
    const elementsToAnimate = document.querySelectorAll('.feature-card, .program-card, .curriculum-card, .faculty-card, .highlight-card, .process-card, .focus-card, .facility-card, .event-card, .activity-card, .eligibility-card, .info-card, .vm-card, .quick-link-card, .achievement-card, .step-card, .section-header, .hod-card');
    
    elementsToAnimate.forEach(el => {
        observer.observe(el);
    });

    // --- HERO SECTION ANIMATIONS (DIRECT APPROACH) ---
    function initHeroAnimations() {
        // Set initial states
        const heroTitle = document.querySelector('.hero-content h1');
        const heroSubtitle = document.querySelector('.hero-content p');
        const heroButtons = document.querySelector('.hero-buttons');

        if (heroTitle) {
            heroTitle.style.opacity = '0';
            heroTitle.style.transform = 'translateY(30px)';
            heroTitle.style.transition = 'all 0.8s ease-out';
        }

        if (heroSubtitle) {
            heroSubtitle.style.opacity = '0';
            heroSubtitle.style.transform = 'translateY(20px)';
            heroSubtitle.style.transition = 'all 0.8s ease-out';
        }

        if (heroButtons) {
            heroButtons.style.opacity = '0';
            heroButtons.style.transform = 'translateY(20px)';
            heroButtons.style.transition = 'all 0.8s ease-out';
        }

        // Animate in sequence
        setTimeout(() => {
            if (heroTitle) {
                heroTitle.style.opacity = '1';
                heroTitle.style.transform = 'translateY(0)';
            }
        }, 300);
        
        setTimeout(() => {
            if (heroSubtitle) {
                heroSubtitle.style.opacity = '1';
                heroSubtitle.style.transform = 'translateY(0)';
            }
        }, 600);
        
        setTimeout(() => {
            if (heroButtons) {
                heroButtons.style.opacity = '1';
                heroButtons.style.transform = 'translateY(0)';
            }
        }, 900);
    }

    // Initialize hero animations immediately
    initHeroAnimations();

    // --- SMOOTH SCROLL ANIMATIONS ---
    function initSmoothScrollAnimations() {
        // Add smooth reveal animations to sections
        const sections = document.querySelectorAll('section');
        
        sections.forEach((section, index) => {
            section.style.opacity = '0';
            section.style.transform = 'translateY(50px)';
            section.style.transition = 'all 0.8s ease-out';
            
            // Stagger the animations
            setTimeout(() => {
                section.style.opacity = '1';
                section.style.transform = 'translateY(0)';
            }, 200 + (index * 200));
        });
    }

    // Initialize smooth scroll animations
    initSmoothScrollAnimations();

    // --- FEATURE CARDS ANIMATION (DIRECT APPROACH) ---
    function initFeatureCardsAnimation() {
        const featureCards = document.querySelectorAll('.feature-card');
        
        featureCards.forEach((card, index) => {
            // Set initial state
            card.style.opacity = '0';
            card.style.transform = 'translateY(50px) scale(0.9)';
            card.style.transition = 'all 0.6s cubic-bezier(0.175, 0.885, 0.32, 1.275)';
            
            // Animate each card with stagger
            setTimeout(() => {
                card.style.opacity = '1';
                card.style.transform = 'translateY(0) scale(1)';
            }, 500 + (index * 150));
        });
    }

    // Initialize feature cards animation
    setTimeout(initFeatureCardsAnimation, 800);

    // --- BUTTON HOVER ANIMATIONS ---
    function initButtonAnimations() {
        const buttons = document.querySelectorAll('.btn');
        
        buttons.forEach(button => {
            button.addEventListener('mouseenter', () => {
                button.style.transform = 'translateY(-5px) scale(1.05)';
                button.style.boxShadow = '0 15px 35px rgba(0,0,0,0.2)';
            });
            
            button.addEventListener('mouseleave', () => {
                button.style.transform = 'translateY(0) scale(1)';
                button.style.boxShadow = '0 8px 25px rgba(0,0,0,0.15)';
            });
        });
    }

    // Initialize button animations
    initButtonAnimations();

    // --- ICON CIRCLE ANIMATIONS ---
    function initIconAnimations() {
        const iconCircles = document.querySelectorAll('.icon-circle');
        
        iconCircles.forEach((icon, index) => {
            icon.style.opacity = '0';
            icon.style.transform = 'scale(0) rotate(180deg)';
            icon.style.transition = 'all 0.6s cubic-bezier(0.175, 0.885, 0.32, 1.275)';
            
            // Faster stagger the icon animations
            setTimeout(() => {
                icon.style.opacity = '1';
                icon.style.transform = 'scale(1) rotate(0deg)';
            }, 400 + (index * 100));
        });
    }

    // Initialize icon animations (faster)
    setTimeout(initIconAnimations, 800);

    // --- ANIMATED COUNTERS ---
    function animateCounter(element) {
        const target = parseInt(element.getAttribute('data-target')) || parseInt(element.textContent);
        const duration = 2000; // 2 seconds
        const step = target / (duration / 16); // 60fps
        let current = 0;

        const timer = setInterval(() => {
            current += step;
            if (current >= target) {
                current = target;
                clearInterval(timer);
            }
            element.textContent = Math.floor(current);
        }, 16);
    }

    // Add counter class to achievement numbers
    const achievementNumbers = document.querySelectorAll('.achievement-card h2, .highlight-card h2');
    achievementNumbers.forEach(el => {
        el.classList.add('counter');
        el.setAttribute('data-target', el.textContent);
    });

    // --- HEADER SCROLL EFFECT (OPTIMIZED) ---
    let lastScrollTop = 0;
    const header = document.querySelector('.header');

    window.addEventListener('scroll', throttle(() => {
        const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
        
        // Add scrolled class for styling
        if (scrollTop > 100) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
        
        lastScrollTop = scrollTop;
    }, 16));

    // --- SMOOTH SCROLLING FOR ANCHOR LINKS ---
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });

    // --- LOADING ANIMATION ---
    function showLoadingAnimation() {
        const loader = document.createElement('div');
        loader.className = 'page-loader';
        loader.innerHTML = `
            <div class="loader-content">
                <div class="loader-spinner"></div>
                <h3>Loading SMVEC IT Department</h3>
                <p>Preparing your experience...</p>
            </div>
        `;
        document.body.appendChild(loader);

        // Remove loader after page loads
        window.addEventListener('load', () => {
            setTimeout(() => {
                loader.style.opacity = '0';
                setTimeout(() => {
                    if (document.body.contains(loader)) {
                        document.body.removeChild(loader);
                    }
                }, 500);
            }, 1000);
        });
    }

    // Show loading animation only on first visit
    if (!sessionStorage.getItem('visited')) {
        showLoadingAnimation();
        sessionStorage.setItem('visited', 'true');
    }

    // --- FLOATING PARTICLES EFFECT (Beautiful) ---
    function createFloatingParticles() {
        // Only create particles on desktop for better performance
        if (window.innerWidth <= 768) return;
        
        const particlesContainer = document.createElement('div');
        particlesContainer.className = 'floating-particles';
        document.body.appendChild(particlesContainer);

        // Create more particles for beautiful effect
        const particleCount = window.innerWidth > 1200 ? 30 : 25;
        
        for (let i = 0; i < particleCount; i++) {
            const particle = document.createElement('div');
            particle.className = 'particle';
            particle.style.left = Math.random() * 100 + '%';
            particle.style.animationDelay = Math.random() * 20 + 's';
            particle.style.animationDuration = (Math.random() * 10 + 15) + 's';
            
            // Add some variety to particles
            if (i % 3 === 0) {
                particle.style.background = 'linear-gradient(45deg, rgba(255, 255, 255, 0.9), rgba(255, 255, 255, 0.3))';
            } else if (i % 3 === 1) {
                particle.style.background = 'linear-gradient(45deg, rgba(255, 255, 255, 0.7), rgba(255, 255, 255, 0.2))';
            }
            
            particlesContainer.appendChild(particle);
        }
    }

    // Add floating particles to hero section (only on desktop)
    const hero = document.querySelector('.hero');
    if (hero && window.innerWidth > 768) {
        createFloatingParticles();
    }

    // --- MOBILE MENU FUNCTIONALITY ---
    function initMobileMenu() {
        const mobileMenuToggle = document.querySelector('.mobile-menu-toggle');
        const mobileMenuOverlay = document.querySelector('.mobile-menu-overlay');
        const mobileMenuClose = document.querySelector('.mobile-menu-close');
        const mobileNavLinks = document.querySelectorAll('.mobile-nav-link');

        // Toggle mobile menu
        if (mobileMenuToggle && mobileMenuOverlay) {
            mobileMenuToggle.addEventListener('click', () => {
                mobileMenuToggle.classList.toggle('active');
                mobileMenuOverlay.classList.toggle('active');
                document.body.style.overflow = mobileMenuOverlay.classList.contains('active') ? 'hidden' : '';
            });

            // Close mobile menu
            if (mobileMenuClose) {
                mobileMenuClose.addEventListener('click', () => {
                    mobileMenuToggle.classList.remove('active');
                    mobileMenuOverlay.classList.remove('active');
                    document.body.style.overflow = '';
                });
            }

            // Close menu when clicking overlay
            mobileMenuOverlay.addEventListener('click', (e) => {
                if (e.target === mobileMenuOverlay) {
                    mobileMenuToggle.classList.remove('active');
                    mobileMenuOverlay.classList.remove('active');
                    document.body.style.overflow = '';
                }
            });

            // Close menu when clicking nav links
            mobileNavLinks.forEach(link => {
                link.addEventListener('click', () => {
                    mobileMenuToggle.classList.remove('active');
                    mobileMenuOverlay.classList.remove('active');
                    document.body.style.overflow = '';
                });
            });

            // Close menu on escape key
            document.addEventListener('keydown', (e) => {
                if (e.key === 'Escape' && mobileMenuOverlay.classList.contains('active')) {
                    mobileMenuToggle.classList.remove('active');
                    mobileMenuOverlay.classList.remove('active');
                    document.body.style.overflow = '';
                }
            });
        }
    }

    // Initialize mobile menu
    initMobileMenu();

    // --- SEARCH FUNCTIONALITY ---
    function initSearch() {
        const searchBtn = document.querySelector('.search-btn');
        
        if (searchBtn) {
            searchBtn.addEventListener('click', () => {
                // Create search overlay
                const searchOverlay = document.createElement('div');
                searchOverlay.className = 'search-overlay';
                searchOverlay.innerHTML = `
                    <div class="search-container">
                        <div class="search-header">
                            <h3>Search SMVEC IT Department</h3>
                            <button class="search-close">
                                <i class="fas fa-times"></i>
                            </button>
                        </div>
                        <div class="search-input-container">
                            <input type="text" class="search-input" placeholder="Search for courses, faculty, events..." autofocus>
                            <button class="search-submit">
                                <i class="fas fa-search"></i>
                            </button>
                        </div>
                        <div class="search-suggestions">
                            <div class="suggestion-item">
                                <i class="fas fa-graduation-cap"></i>
                                <span>B.Tech Information Technology</span>
                            </div>
                            <div class="suggestion-item">
                                <i class="fas fa-flask"></i>
                                <span>Research Projects</span>
                            </div>
                            <div class="suggestion-item">
                                <i class="fas fa-briefcase"></i>
                                <span>Placement Opportunities</span>
                            </div>
                            <div class="suggestion-item">
                                <i class="fas fa-calendar-alt"></i>
                                <span>Upcoming Events</span>
                            </div>
                        </div>
                    </div>
                `;
                
                document.body.appendChild(searchOverlay);
                document.body.style.overflow = 'hidden';
                
                // Close search functionality
                const closeSearch = () => {
                    searchOverlay.remove();
                    document.body.style.overflow = '';
                };
                
                searchOverlay.querySelector('.search-close').addEventListener('click', closeSearch);
                searchOverlay.addEventListener('click', (e) => {
                    if (e.target === searchOverlay) closeSearch();
                });
                
                document.addEventListener('keydown', (e) => {
                    if (e.key === 'Escape') closeSearch();
                });
            });
        }
    }

    // Initialize search
    initSearch();

    // --- DROPDOWN MENU INTERACTIONS ---
    function initDropdowns() {
        const dropdowns = document.querySelectorAll('.dropdown');
        
        dropdowns.forEach(dropdown => {
            const toggle = dropdown.querySelector('.dropdown-toggle');
            const menu = dropdown.querySelector('.dropdown-menu');
            
            if (toggle && menu) {
                // Handle click events for mobile
                toggle.addEventListener('click', (e) => {
                    if (window.innerWidth <= 768) {
                        e.preventDefault();
                        menu.classList.toggle('active');
                    }
                });
                
                // Close dropdown when clicking outside
                document.addEventListener('click', (e) => {
                    if (!dropdown.contains(e.target)) {
                        menu.classList.remove('active');
                    }
                });
            }
        });
    }

    // Initialize dropdowns
    initDropdowns();

    // --- TESTIMONIALS CAROUSEL ---
    function initTestimonialsCarousel() {
        const testimonialCards = document.querySelectorAll('.testimonial-card');
        const navDots = document.querySelectorAll('.nav-dot');
        let currentSlide = 0;

        function showSlide(index) {
            // Hide all cards
            testimonialCards.forEach(card => card.classList.remove('active'));
            navDots.forEach(dot => dot.classList.remove('active'));

            // Show current card
            if (testimonialCards[index]) {
                testimonialCards[index].classList.add('active');
            }
            if (navDots[index]) {
                navDots[index].classList.add('active');
            }
        }

        // Auto-advance carousel
        function nextSlide() {
            currentSlide = (currentSlide + 1) % testimonialCards.length;
            showSlide(currentSlide);
        }

        // Set up auto-advance
        setInterval(nextSlide, 5000); // Change slide every 5 seconds

        // Add click handlers to navigation dots
        navDots.forEach((dot, index) => {
            dot.addEventListener('click', () => {
                currentSlide = index;
                showSlide(currentSlide);
            });
        });

        // Initialize first slide
        showSlide(0);
    }

    // Initialize testimonials carousel if it exists
    if (document.querySelector('.testimonials-carousel')) {
        initTestimonialsCarousel();
    }

    // --- PERFORMANCE OPTIMIZATION ---
    // Throttle scroll events
    function throttle(func, limit) {
        let inThrottle;
        return function() {
            const args = arguments;
            const context = this;
            if (!inThrottle) {
                func.apply(context, args);
                inThrottle = true;
                setTimeout(() => inThrottle = false, limit);
            }
        }
    }

    // --- SMOOTH SCROLL-TRIGGERED ANIMATIONS ---
    function initScrollAnimations() {
        const animatedElements = document.querySelectorAll('.feature-card, .hod-card, .testimonial-card, .quick-link-card');
        
        const scrollObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.style.opacity = '1';
                    entry.target.style.transform = 'translateY(0) scale(1)';
                    entry.target.classList.add('animate-in');
                }
            });
        }, {
            threshold: 0.1,
            rootMargin: '0px 0px -50px 0px'
        });

        animatedElements.forEach(element => {
            element.style.opacity = '0';
            element.style.transform = 'translateY(50px) scale(0.9)';
            element.style.transition = 'all 0.8s cubic-bezier(0.175, 0.885, 0.32, 1.275)';
            scrollObserver.observe(element);
        });
    }

    // Initialize scroll animations
    setTimeout(initScrollAnimations, 500);

    // --- PARALLAX EFFECT FOR HERO (DISABLED TO PREVENT CONFLICTS) ---
    // Commented out to ensure smooth animations without conflicts
    /*
    function initParallaxEffect() {
        if (window.innerWidth <= 768) return; // Skip on mobile
        
        window.addEventListener('scroll', throttle(() => {
            const scrolled = window.pageYOffset;
            const hero = document.querySelector('.hero');
            const heroContent = document.querySelector('.hero-content');
            
            if (hero && heroContent) {
                const rate = scrolled * -0.3;
                heroContent.style.transform = `translateY(${rate}px)`;
            }
        }, 16));
    }

    // Initialize parallax effect
    initParallaxEffect();
    */

    // --- SMOOTH HOVER EFFECTS (OPTIMIZED) ---
    // Add smooth hover effects without causing layout shifts
    document.querySelectorAll('.btn, .nav-link, .feature-card, .faculty-card, .highlight-card').forEach(element => {
        element.addEventListener('mouseenter', () => {
            element.style.transition = 'all 0.3s ease';
        });
        
        element.addEventListener('mouseleave', () => {
            element.style.transition = 'all 0.3s ease';
        });
    });

    // --- TEXT REVEAL ANIMATION (DISABLED FOR BETTER PERFORMANCE) ---
    // Commented out to prevent conflicts and ensure smooth animations
    /*
    function initTextRevealAnimation() {
        const textElements = document.querySelectorAll('.hero-content h1, .hero-content p');
        
        textElements.forEach((element, index) => {
            const text = element.textContent;
            element.innerHTML = '';
            element.style.opacity = '1';
            
            // Create span for each character
            for (let i = 0; i < text.length; i++) {
                const span = document.createElement('span');
                span.textContent = text[i] === ' ' ? '\u00A0' : text[i];
                span.style.opacity = '0';
                span.style.transform = 'translateY(20px)';
                span.style.transition = `all 0.5s ease ${(i * 0.05) + (index * 0.5)}s`;
                element.appendChild(span);
            }
            
            // Animate characters
            setTimeout(() => {
                element.querySelectorAll('span').forEach(span => {
                    span.style.opacity = '1';
                    span.style.transform = 'translateY(0)';
                });
            }, 1000 + (index * 500));
        });
    }

    // Initialize text reveal animation
    setTimeout(initTextRevealAnimation, 500);
    */

    console.log("Beautiful smooth animations and interactive features initialized successfully!");
});
