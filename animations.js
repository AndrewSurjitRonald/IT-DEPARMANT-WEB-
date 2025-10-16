// animations.js - Modern animations and interactive features for SMVEC IT Department Website

document.addEventListener('DOMContentLoaded', function() {
    console.log("Animations and interactive features loaded!");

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

    // --- HEADER SCROLL EFFECT ---
    let lastScrollTop = 0;
    const header = document.querySelector('.header');

    window.addEventListener('scroll', () => {
        const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
        
        if (scrollTop > 100) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }

        // Hide/show header on scroll (DISABLED TO PREVENT ALIGNMENT ISSUES)
        // Commented out to prevent header jumping during scroll
        /*
        if (scrollTop > lastScrollTop && scrollTop > 200) {
            header.style.transform = 'translateY(-100%)';
        } else {
            header.style.transform = 'translateY(0)';
        }
        */
        
        lastScrollTop = scrollTop;
    });

    // --- PARALLAX EFFECT FOR HERO (DISABLED TO PREVENT ALIGNMENT ISSUES) ---
    // Commented out to prevent content shifting during scroll
    /*
    window.addEventListener('scroll', () => {
        const scrolled = window.pageYOffset;
        const hero = document.querySelector('.hero');
        if (hero) {
            const rate = scrolled * -0.5;
            hero.style.transform = `translateY(${rate}px)`;
        }
    });
    */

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
                    document.body.removeChild(loader);
                }, 500);
            }, 1000);
        });
    }

    // Show loading animation only on first visit
    if (!sessionStorage.getItem('visited')) {
        showLoadingAnimation();
        sessionStorage.setItem('visited', 'true');
    }

    // --- TYPING ANIMATION FOR HERO TEXT ---
    function typeWriter(element, text, speed = 100) {
        let i = 0;
        element.innerHTML = '';
        
        function type() {
            if (i < text.length) {
                element.innerHTML += text.charAt(i);
                i++;
                setTimeout(type, speed);
            }
        }
        type();
    }

    // Apply typing animation to hero title (DISABLED TO PREVENT ALIGNMENT ISSUES)
    // Commented out to prevent text shifting during animation
    /*
    const heroTitle = document.querySelector('.hero-content h1');
    if (heroTitle) {
        const originalText = heroTitle.textContent;
        setTimeout(() => {
            typeWriter(heroTitle, originalText, 80);
        }, 2000);
    }
    */

    // --- FLOATING PARTICLES EFFECT (Performance Optimized) ---
    function createFloatingParticles() {
        // Only create particles on desktop for better performance
        if (window.innerWidth <= 768) return;
        
        const particlesContainer = document.createElement('div');
        particlesContainer.className = 'floating-particles';
        document.body.appendChild(particlesContainer);

        // Reduce particle count for better performance
        const particleCount = window.innerWidth > 1200 ? 30 : 20;
        
        for (let i = 0; i < particleCount; i++) {
            const particle = document.createElement('div');
            particle.className = 'particle';
            particle.style.left = Math.random() * 100 + '%';
            particle.style.animationDelay = Math.random() * 20 + 's';
            particle.style.animationDuration = (Math.random() * 10 + 10) + 's';
            particlesContainer.appendChild(particle);
        }
    }

    // Add floating particles to hero section (only on desktop)
    const hero = document.querySelector('.hero');
    if (hero && window.innerWidth > 768) {
        createFloatingParticles();
    }

    // --- INTERACTIVE CARD TILT EFFECT (DISABLED TO PREVENT ALIGNMENT ISSUES) ---
    // Commented out to prevent card shifting during hover
    /*
    if (window.innerWidth > 768) {
        document.querySelectorAll('.feature-card, .program-card, .curriculum-card, .faculty-card, .highlight-card, .process-card, .focus-card, .facility-card, .event-card, .activity-card, .eligibility-card, .info-card, .vm-card, .quick-link-card, .achievement-card, .step-card').forEach(card => {
            card.addEventListener('mousemove', throttle((e) => {
                const rect = card.getBoundingClientRect();
                const x = e.clientX - rect.left;
                const y = e.clientY - rect.top;
                
                const centerX = rect.width / 2;
                const centerY = rect.height / 2;
                
                const rotateX = (y - centerY) / 10;
                const rotateY = (centerX - x) / 10;
                
                card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateZ(10px)`;
            }, 16));
            
            card.addEventListener('mouseleave', () => {
                card.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg) translateZ(0px)';
            });
        });
    }
    */

    // --- DYNAMIC BACKGROUND GRADIENT ---
    function updateBackgroundGradient() {
        const colors = [
            'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
            'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)',
            'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)',
            'linear-gradient(135deg, #43e97b 0%, #38f9d7 100%)',
            'linear-gradient(135deg, #fa709a 0%, #fee140 100%)'
        ];
        
        const randomColor = colors[Math.floor(Math.random() * colors.length)];
        document.documentElement.style.setProperty('--dynamic-gradient', randomColor);
    }

    // Update gradient every 30 seconds
    setInterval(updateBackgroundGradient, 30000);
    updateBackgroundGradient(); // Initial call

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

    // Apply throttling to scroll events
    window.addEventListener('scroll', throttle(() => {
        // Scroll-based animations are handled here
    }, 16)); // ~60fps

    console.log("All animations and interactive features initialized successfully!");
});
