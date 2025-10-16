// page-logic.js for the entire SMVEC IT Department Website

document.addEventListener('DOMContentLoaded', function() {
    console.log("Website and scripts loaded successfully!");

    // --- FACILITIES CAROUSEL ---
    initializeCarousel();

    // --- LOGIC FOR EXAM RESULT PAGE ---

    // Find the result form on the page. If it doesn't exist, the rest of the code won't run.
    const resultForm = document.querySelector('.result-form-container form');
    
    if (resultForm) {
        const captchaTextBox = document.querySelector('.captcha-box');
        const captchaInput = document.getElementById('captcha-input');
        const refreshButton = document.getElementById('refresh-captcha');

        // Check if all required elements exist
        if (!captchaTextBox || !captchaInput) {
            console.error('CAPTCHA elements not found. Please check the HTML structure.');
            return;
        }

        // Function to generate a random string for the CAPTCHA
        const generateCaptcha = () => {
            const chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789";
            let captcha = "";
            for (let i = 0; i < 6; i++) {
                captcha += chars.charAt(Math.floor(Math.random() * chars.length));
            }
            captchaTextBox.textContent = captcha; // Display the new captcha
        };

        // Handle form submission
        resultForm.addEventListener('submit', function(event) {
            // Prevent the form from actually submitting to a server
            event.preventDefault();

            const regNumber = document.getElementById('reg-number').value;
            const dob = document.getElementById('dob').value;
            
            // Basic Validation
            if (regNumber.trim() === '' || dob.trim() === '' || captchaInput.value.trim() === '') {
                alert('Please fill in all required fields.');
                return;
            }

            // CAPTCHA Validation (case-sensitive)
            if (captchaInput.value !== captchaTextBox.textContent) {
                alert('CAPTCHA does not match. Please try again.');
                generateCaptcha(); // Generate a new captcha after a failed attempt
                captchaInput.value = ''; // Clear the input field
                return;
            }

            // If everything is correct
            alert('Validation successful! Submitting to the server...');
            // In a real application, this is where you would send the data to the server.
            // For now, we just reset the form.
            resultForm.reset();
            generateCaptcha();
        });
        
        // Handle reset button click
        resultForm.addEventListener('reset', function() {
            // Generate a new captcha when the form is reset
            setTimeout(generateCaptcha, 0);
        });

        // Add click event to the refresh button
        if (refreshButton) {
            refreshButton.addEventListener('click', generateCaptcha);
        }

        // Generate the first CAPTCHA when the page loads
        generateCaptcha();
    }

    // --- CONTACT FORM LOGIC ---
    const contactForm = document.getElementById('contact-form');
    
    if (contactForm) {
        contactForm.addEventListener('submit', function(event) {
            event.preventDefault();
            
            // Get form data
            const formData = new FormData(contactForm);
            const name = formData.get('name');
            const email = formData.get('email');
            const subject = formData.get('subject');
            const message = formData.get('message');
            
            // Basic validation
            if (!name || !email || !subject || !message) {
                alert('Please fill in all required fields.');
                return;
            }
            
            // Email validation
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailRegex.test(email)) {
                alert('Please enter a valid email address.');
                return;
            }
            
            // Simulate form submission
            alert('Thank you for your message! We will get back to you soon.');
            contactForm.reset();
        });
    }
});

// --- CAROUSEL FUNCTIONS ---
let currentSlideIndex = 0;
let carouselInterval;

function initializeCarousel() {
    const slides = document.querySelectorAll('.carousel-slide');
    const indicators = document.querySelectorAll('.indicator');
    
    if (slides.length === 0) return;
    
    // Start automatic slideshow
    startCarousel();
    
    // Pause on hover
    const carousel = document.querySelector('.facilities-carousel');
    if (carousel) {
        carousel.addEventListener('mouseenter', stopCarousel);
        carousel.addEventListener('mouseleave', startCarousel);
    }
}

function startCarousel() {
    carouselInterval = setInterval(() => {
        changeSlide(1);
    }, 4000); // Change slide every 4 seconds
}

function stopCarousel() {
    clearInterval(carouselInterval);
}

function changeSlide(direction) {
    const slides = document.querySelectorAll('.carousel-slide');
    const indicators = document.querySelectorAll('.indicator');
    
    if (slides.length === 0) return;
    
    // Remove active class from current slide and indicator
    slides[currentSlideIndex].classList.remove('active');
    indicators[currentSlideIndex].classList.remove('active');
    
    // Calculate new slide index
    currentSlideIndex += direction;
    
    if (currentSlideIndex >= slides.length) {
        currentSlideIndex = 0;
    } else if (currentSlideIndex < 0) {
        currentSlideIndex = slides.length - 1;
    }
    
    // Add active class to new slide and indicator
    slides[currentSlideIndex].classList.add('active');
    indicators[currentSlideIndex].classList.add('active');
}

// --- FACULTY PAGINATION FUNCTIONS ---
function initializeFacultyPage() {
    const facultyCards = document.querySelectorAll('.faculty-card');
    const filterButtons = document.querySelectorAll('.faculty-filters .filter-btn');
    const searchInput = document.getElementById('faculty-search');
    const clearSearchBtn = document.getElementById('clear-search');
    const modal = document.getElementById('facultyModal');
    const modalClose = document.querySelector('.faculty-modal .modal-close');
    const prevBtn = document.getElementById('prevBtn');
    const nextBtn = document.getElementById('nextBtn');
    const pageIndicators = document.getElementById('pageIndicators');
    const facultyGrid = document.getElementById('faculty-grid');
    
    // Initialize filtered cards with all cards
    filteredCards = Array.from(facultyCards);
    
    // Initialize pagination
    initializePagination();
    
    // Filter functionality
    if (filterButtons.length > 0) {
        filterButtons.forEach(button => {
            button.addEventListener('click', function() {
                const filter = this.getAttribute('data-filter');
                
                // Update active button
                filterButtons.forEach(btn => btn.classList.remove('active'));
                this.classList.add('active');
                
                // Filter faculty cards
                filterFacultyCards(filter, searchInput ? searchInput.value : '');
            });
        });
    }

    // Search functionality
    if (searchInput) {
        searchInput.addEventListener('input', function() {
            const searchTerm = this.value.toLowerCase();
            const activeFilter = document.querySelector('.faculty-filters .filter-btn.active');
            const currentFilter = activeFilter ? activeFilter.getAttribute('data-filter') : 'all';
            
            filterFacultyCards(currentFilter, searchTerm);
        });
    }

    // Clear search functionality
    if (clearSearchBtn) {
        clearSearchBtn.addEventListener('click', function() {
            if (searchInput) {
                searchInput.value = '';
                const activeFilter = document.querySelector('.faculty-filters .filter-btn.active');
                const currentFilter = activeFilter ? activeFilter.getAttribute('data-filter') : 'all';
                
                filterFacultyCards(currentFilter, '');
            }
        });
    }

    // Pagination functionality
    if (prevBtn) {
        prevBtn.addEventListener('click', function() {
            if (currentPage > 0) {
                currentPage--;
                displayCurrentPage();
            }
        });
    }

    if (nextBtn) {
        nextBtn.addEventListener('click', function() {
            const totalPages = Math.ceil(filteredCards.length / itemsPerPage);
            if (currentPage < totalPages - 1) {
                currentPage++;
                displayCurrentPage();
            }
        });
    }

    // Modal functionality
    if (facultyCards.length > 0 && modal) {
        facultyCards.forEach(card => {
            card.addEventListener('click', function() {
                const name = this.getAttribute('data-name') || this.querySelector('h3').textContent;
                const designation = this.querySelector('.designation').textContent;
                const qualifications = this.querySelector('.qualifications').textContent;
                const specialization = this.getAttribute('data-specialization') || this.querySelector('.faculty-info').textContent.replace('Specialization:', '').trim();
                const email = this.querySelector('.faculty-email').textContent.replace('📧', '').trim();
                
                // Update modal content
                document.getElementById('modal-name').textContent = name;
                document.getElementById('modal-designation').textContent = designation;
                document.getElementById('modal-qualifications').textContent = qualifications;
                document.getElementById('modal-specialization').textContent = specialization;
                document.getElementById('modal-email').textContent = email;
                document.getElementById('modal-about').textContent = `Experienced educator with extensive research background in ${specialization}. Committed to providing quality education and mentoring students in their academic journey.`;
                
                modal.style.display = 'block';
                document.body.style.overflow = 'hidden';
            });
        });
    }

    // Close modal functionality
    if (modalClose && modal) {
        modalClose.addEventListener('click', function() {
            modal.style.display = 'none';
            document.body.style.overflow = 'auto';
        });
    }

    // Close modal when clicking outside
    if (modal) {
        modal.addEventListener('click', function(e) {
            if (e.target === modal) {
                modal.style.display = 'none';
                document.body.style.overflow = 'auto';
            }
        });
    }

    // Close modal with Escape key
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape' && modal && modal.style.display === 'block') {
            modal.style.display = 'none';
            document.body.style.overflow = 'auto';
        }
    });
}

function initializePagination() {
    displayCurrentPage();
    updatePaginationControls();
}

function displayCurrentPage() {
    const facultyGrid = document.getElementById('faculty-grid');
    if (!facultyGrid) return;
    
    // Clear current display
    facultyGrid.innerHTML = '';
    
    // Calculate start and end indices
    const startIndex = currentPage * itemsPerPage;
    const endIndex = startIndex + itemsPerPage;
    const currentPageCards = filteredCards.slice(startIndex, endIndex);
    
    // Display current page cards
    currentPageCards.forEach(card => {
        facultyGrid.appendChild(card.cloneNode(true));
    });
    
    // Update pagination controls
    updatePaginationControls();
}

function updatePaginationControls() {
    const prevBtn = document.getElementById('prevBtn');
    const nextBtn = document.getElementById('nextBtn');
    const pageIndicators = document.getElementById('pageIndicators');
    
    if (!prevBtn || !nextBtn || !pageIndicators) return;
    
    const totalPages = Math.ceil(filteredCards.length / itemsPerPage);
    
    // Update previous button
    prevBtn.disabled = currentPage === 0;
    
    // Update next button
    nextBtn.disabled = currentPage >= totalPages - 1;
    
    // Update page indicators
    pageIndicators.innerHTML = '';
    for (let i = 0; i < totalPages; i++) {
        const indicator = document.createElement('div');
        indicator.className = `page-indicator ${i === currentPage ? 'active' : ''}`;
        indicator.addEventListener('click', function() {
            currentPage = i;
            displayCurrentPage();
        });
        pageIndicators.appendChild(indicator);
    }
}

function filterFacultyCards(category, searchTerm) {
    const allCards = document.querySelectorAll('.faculty-card');
    filteredCards = [];
    
    allCards.forEach(card => {
        const cardCategory = card.getAttribute('data-category');
        const name = card.getAttribute('data-name') || card.querySelector('h3').textContent;
        const specialization = card.getAttribute('data-specialization') || card.querySelector('.faculty-info').textContent;
        const designation = card.querySelector('.designation').textContent;
        
        const matchesCategory = category === 'all' || cardCategory === category;
        const matchesSearch = searchTerm === '' || 
            name.toLowerCase().includes(searchTerm) ||
            specialization.toLowerCase().includes(searchTerm) ||
            designation.toLowerCase().includes(searchTerm);
        
        if (matchesCategory && matchesSearch) {
            filteredCards.push(card);
        }
    });
    
    // Reset to first page and display
    currentPage = 0;
    displayCurrentPage();
}

function currentSlide(index) {
    const slides = document.querySelectorAll('.carousel-slide');
    const indicators = document.querySelectorAll('.indicator');
    
    if (slides.length === 0) return;
    
    // Remove active class from current slide and indicator
    slides[currentSlideIndex].classList.remove('active');
    indicators[currentSlideIndex].classList.remove('active');
    
    // Set new slide index
    currentSlideIndex = index - 1;
    
    // Add active class to new slide and indicator
    slides[currentSlideIndex].classList.add('active');
    indicators[currentSlideIndex].classList.add('active');
}

// --- FACULTY PAGINATION FUNCTIONS ---
function initializeFacultyPage() {
    const facultyCards = document.querySelectorAll('.faculty-card');
    const filterButtons = document.querySelectorAll('.faculty-filters .filter-btn');
    const searchInput = document.getElementById('faculty-search');
    const clearSearchBtn = document.getElementById('clear-search');
    const modal = document.getElementById('facultyModal');
    const modalClose = document.querySelector('.faculty-modal .modal-close');
    const prevBtn = document.getElementById('prevBtn');
    const nextBtn = document.getElementById('nextBtn');
    const pageIndicators = document.getElementById('pageIndicators');
    const facultyGrid = document.getElementById('faculty-grid');
    
    // Initialize filtered cards with all cards
    filteredCards = Array.from(facultyCards);
    
    // Initialize pagination
    initializePagination();
    
    // Filter functionality
    if (filterButtons.length > 0) {
        filterButtons.forEach(button => {
            button.addEventListener('click', function() {
                const filter = this.getAttribute('data-filter');
                
                // Update active button
                filterButtons.forEach(btn => btn.classList.remove('active'));
                this.classList.add('active');
                
                // Filter faculty cards
                filterFacultyCards(filter, searchInput ? searchInput.value : '');
            });
        });
    }

    // Search functionality
    if (searchInput) {
        searchInput.addEventListener('input', function() {
            const searchTerm = this.value.toLowerCase();
            const activeFilter = document.querySelector('.faculty-filters .filter-btn.active');
            const currentFilter = activeFilter ? activeFilter.getAttribute('data-filter') : 'all';
            
            filterFacultyCards(currentFilter, searchTerm);
        });
    }

    // Clear search functionality
    if (clearSearchBtn) {
        clearSearchBtn.addEventListener('click', function() {
            if (searchInput) {
                searchInput.value = '';
                const activeFilter = document.querySelector('.faculty-filters .filter-btn.active');
                const currentFilter = activeFilter ? activeFilter.getAttribute('data-filter') : 'all';
                
                filterFacultyCards(currentFilter, '');
            }
        });
    }

    // Pagination functionality
    if (prevBtn) {
        prevBtn.addEventListener('click', function() {
            if (currentPage > 0) {
                currentPage--;
                displayCurrentPage();
            }
        });
    }

    if (nextBtn) {
        nextBtn.addEventListener('click', function() {
            const totalPages = Math.ceil(filteredCards.length / itemsPerPage);
            if (currentPage < totalPages - 1) {
                currentPage++;
                displayCurrentPage();
            }
        });
    }

    // Modal functionality
    if (facultyCards.length > 0 && modal) {
        facultyCards.forEach(card => {
            card.addEventListener('click', function() {
                const name = this.getAttribute('data-name') || this.querySelector('h3').textContent;
                const designation = this.querySelector('.designation').textContent;
                const qualifications = this.querySelector('.qualifications').textContent;
                const specialization = this.getAttribute('data-specialization') || this.querySelector('.faculty-info').textContent.replace('Specialization:', '').trim();
                const email = this.querySelector('.faculty-email').textContent.replace('📧', '').trim();
                
                // Update modal content
                document.getElementById('modal-name').textContent = name;
                document.getElementById('modal-designation').textContent = designation;
                document.getElementById('modal-qualifications').textContent = qualifications;
                document.getElementById('modal-specialization').textContent = specialization;
                document.getElementById('modal-email').textContent = email;
                document.getElementById('modal-about').textContent = `Experienced educator with extensive research background in ${specialization}. Committed to providing quality education and mentoring students in their academic journey.`;
                
                modal.style.display = 'block';
                document.body.style.overflow = 'hidden';
            });
        });
    }

    // Close modal functionality
    if (modalClose && modal) {
        modalClose.addEventListener('click', function() {
            modal.style.display = 'none';
            document.body.style.overflow = 'auto';
        });
    }

    // Close modal when clicking outside
    if (modal) {
        modal.addEventListener('click', function(e) {
            if (e.target === modal) {
                modal.style.display = 'none';
                document.body.style.overflow = 'auto';
            }
        });
    }

    // Close modal with Escape key
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape' && modal && modal.style.display === 'block') {
            modal.style.display = 'none';
            document.body.style.overflow = 'auto';
        }
    });
}

function initializePagination() {
    displayCurrentPage();
    updatePaginationControls();
}

function displayCurrentPage() {
    const facultyGrid = document.getElementById('faculty-grid');
    if (!facultyGrid) return;
    
    // Clear current display
    facultyGrid.innerHTML = '';
    
    // Calculate start and end indices
    const startIndex = currentPage * itemsPerPage;
    const endIndex = startIndex + itemsPerPage;
    const currentPageCards = filteredCards.slice(startIndex, endIndex);
    
    // Display current page cards
    currentPageCards.forEach(card => {
        facultyGrid.appendChild(card.cloneNode(true));
    });
    
    // Update pagination controls
    updatePaginationControls();
}

function updatePaginationControls() {
    const prevBtn = document.getElementById('prevBtn');
    const nextBtn = document.getElementById('nextBtn');
    const pageIndicators = document.getElementById('pageIndicators');
    
    if (!prevBtn || !nextBtn || !pageIndicators) return;
    
    const totalPages = Math.ceil(filteredCards.length / itemsPerPage);
    
    // Update previous button
    prevBtn.disabled = currentPage === 0;
    
    // Update next button
    nextBtn.disabled = currentPage >= totalPages - 1;
    
    // Update page indicators
    pageIndicators.innerHTML = '';
    for (let i = 0; i < totalPages; i++) {
        const indicator = document.createElement('div');
        indicator.className = `page-indicator ${i === currentPage ? 'active' : ''}`;
        indicator.addEventListener('click', function() {
            currentPage = i;
            displayCurrentPage();
        });
        pageIndicators.appendChild(indicator);
    }
}

function filterFacultyCards(category, searchTerm) {
    const allCards = document.querySelectorAll('.faculty-card');
    filteredCards = [];
    
    allCards.forEach(card => {
        const cardCategory = card.getAttribute('data-category');
        const name = card.getAttribute('data-name') || card.querySelector('h3').textContent;
        const specialization = card.getAttribute('data-specialization') || card.querySelector('.faculty-info').textContent;
        const designation = card.querySelector('.designation').textContent;
        
        const matchesCategory = category === 'all' || cardCategory === category;
        const matchesSearch = searchTerm === '' || 
            name.toLowerCase().includes(searchTerm) ||
            specialization.toLowerCase().includes(searchTerm) ||
            designation.toLowerCase().includes(searchTerm);
        
        if (matchesCategory && matchesSearch) {
            filteredCards.push(card);
        }
    });
    
    // Reset to first page and display
    currentPage = 0;
    displayCurrentPage();
}