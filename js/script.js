// ===================================
// VOLARIA HOMEPAGE - JAVASCRIPT
// Vanilla JS - No dependencies required
// ===================================

// Wait for DOM to be fully loaded
document.addEventListener('DOMContentLoaded', function() {
    // Initialize all components
    initMobileMenu();
    initHeroSlider();
    initMilestoneCounters();
    initBookingForm();
    initServiceCards();
    initTestimonialsCarousel();
    initNewsletterForm();
    initScrollReveal();
    initSmoothScroll();
});

// ===================================
// MOBILE MENU TOGGLE
// ===================================
function initMobileMenu() {
    const menuToggle = document.querySelector('.mobile-menu-toggle');
    const navMenu = document.querySelector('.nav-menu');
    
    if (!menuToggle || !navMenu) return;
    
    menuToggle.addEventListener('click', function() {
        const isExpanded = menuToggle.getAttribute('aria-expanded') === 'true';
        
        menuToggle.setAttribute('aria-expanded', !isExpanded);
        navMenu.classList.toggle('active');
        
        // Prevent body scroll when menu is open
        document.body.style.overflow = isExpanded ? '' : 'hidden';
    });
    
    // Close menu when clicking nav links
    const navLinks = navMenu.querySelectorAll('a');
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            navMenu.classList.remove('active');
            menuToggle.setAttribute('aria-expanded', 'false');
            document.body.style.overflow = '';
        });
    });
    
    // Close menu on escape key
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && navMenu.classList.contains('active')) {
            navMenu.classList.remove('active');
            menuToggle.setAttribute('aria-expanded', 'false');
            document.body.style.overflow = '';
        }
    });
}

// ===================================
// HERO SLIDER
// ===================================
function initHeroSlider() {
    const slides = document.querySelectorAll('.slide');
    const indicators = document.querySelectorAll('.slider-indicators .indicator');
    const prevBtn = document.querySelector('.slider-nav.prev');
    const nextBtn = document.querySelector('.slider-nav.next');
    
    if (!slides.length) return;
    
    let currentSlide = 0;
    const totalSlides = slides.length;
    let autoplayInterval;
    
    // Show specific slide
    function showSlide(index) {
        // Remove active class from all slides and indicators
        slides.forEach(slide => slide.classList.remove('active'));
        indicators.forEach(indicator => indicator.classList.remove('active'));
        
        // Add active class to current slide and indicator
        slides[index].classList.add('active');
        indicators[index].classList.add('active');
        
        currentSlide = index;
    }
    
    // Next slide
    function nextSlide() {
        const next = (currentSlide + 1) % totalSlides;
        showSlide(next);
    }
    
    // Previous slide
    function prevSlide() {
        const prev = (currentSlide - 1 + totalSlides) % totalSlides;
        showSlide(prev);
    }
    
    // Auto play
    function startAutoplay() {
        autoplayInterval = setInterval(nextSlide, 5000);
    }
    
    function stopAutoplay() {
        clearInterval(autoplayInterval);
    }
    
    // Event listeners
    if (prevBtn) {
        prevBtn.addEventListener('click', () => {
            prevSlide();
            stopAutoplay();
            startAutoplay(); // Restart autoplay
        });
    }
    
    if (nextBtn) {
        nextBtn.addEventListener('click', () => {
            nextSlide();
            stopAutoplay();
            startAutoplay();
        });
    }
    
    // Indicator click events
    indicators.forEach((indicator, index) => {
        indicator.addEventListener('click', () => {
            showSlide(index);
            stopAutoplay();
            startAutoplay();
        });
    });
    
    // Keyboard navigation
    document.addEventListener('keydown', (e) => {
        if (e.key === 'ArrowLeft') prevSlide();
        if (e.key === 'ArrowRight') nextSlide();
    });
    
    // Pause on hover
    const sliderContainer = document.querySelector('.slider-container');
    if (sliderContainer) {
        sliderContainer.addEventListener('mouseenter', stopAutoplay);
        sliderContainer.addEventListener('mouseleave', startAutoplay);
    }
    
    // Start autoplay
    startAutoplay();
}

// ===================================
// MILESTONE COUNTERS
// Animate counters when they come into view
// ===================================
function initMilestoneCounters() {
    const counters = document.querySelectorAll('.milestone-number');
    
    if (!counters.length) return;
    
    let hasAnimated = false;
    
    // Observer for when milestones come into view
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting && !hasAnimated) {
                hasAnimated = true;
                animateCounters();
            }
        });
    }, { threshold: 0.5 });
    
    // Observe the first counter
    observer.observe(counters[0]);
    
    // Animate all counters
    function animateCounters() {
        counters.forEach(counter => {
            const target = parseInt(counter.getAttribute('data-target'));
            const duration = 2000; // 2 seconds
            const increment = target / (duration / 16); // 60fps
            let current = 0;
            
            const updateCounter = () => {
                current += increment;
                if (current < target) {
                    counter.textContent = Math.floor(current);
                    requestAnimationFrame(updateCounter);
                } else {
                    counter.textContent = target;
                }
            };
            
            updateCounter();
        });
    }
}

// ===================================
// BOOKING FORM HANDLER
// ===================================
function initBookingForm() {
    const bookingForm = document.getElementById('quickBookingForm');
    
    if (!bookingForm) return;
    
    // Set minimum date to today
    const checkInInput = document.getElementById('check-in');
    const checkOutInput = document.getElementById('check-out');
    const today = new Date().toISOString().split('T')[0];
    
    if (checkInInput) checkInInput.setAttribute('min', today);
    if (checkOutInput) checkOutInput.setAttribute('min', today);
    
    // Update check-out minimum when check-in changes
    if (checkInInput && checkOutInput) {
        checkInInput.addEventListener('change', function() {
            checkOutInput.setAttribute('min', this.value);
            if (checkOutInput.value && checkOutInput.value < this.value) {
                checkOutInput.value = '';
            }
        });
    }
    
    // Form submission
    bookingForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        // Gather form data
        const formData = {
            serviceType: document.getElementById('service-type').value,
            location: document.getElementById('location').value,
            checkIn: document.getElementById('check-in').value,
            checkOut: document.getElementById('check-out').value,
            guests: document.getElementById('guests').value
        };
        
        // Call the booking handler function
        onQuickBookSubmit(formData);
    });
}

/**
 * BOOKING SUBMISSION HANDLER
 * Replace this function with your actual API call
 * @param {Object} formData - The booking form data
 */
function onQuickBookSubmit(formData) {
    console.log('Booking submitted:', formData);
    
    // TODO: Replace with actual API endpoint
    // Example:
    // fetch('/api/bookings', {
    //     method: 'POST',
    //     headers: {
    //         'Content-Type': 'application/json',
    //     },
    //     body: JSON.stringify(formData)
    // })
    // .then(response => response.json())
    // .then(data => {
    //     alert('Booking successful! Reference: ' + data.bookingId);
    //     // Redirect to confirmation page
    //     window.location.href = '/booking-confirmation?id=' + data.bookingId;
    // })
    // .catch(error => {
    //     console.error('Booking error:', error);
    //     alert('Sorry, there was an error processing your booking. Please try again.');
    // });
    
    // Temporary success message
    alert(`Thank you for your booking request!\n\nService: ${formData.serviceType}\nDestination: ${formData.location}\nCheck-in: ${formData.checkIn}\nCheck-out: ${formData.checkOut}\nGuests: ${formData.guests}\n\nWe'll contact you shortly to confirm your booking.`);
    
    // Reset form
    document.getElementById('quickBookingForm').reset();
}

// ===================================
// SERVICE CARDS - PREFILL BOOKING FORM
// ===================================
function initServiceCards() {
    const serviceButtons = document.querySelectorAll('.service-card .btn-secondary');
    
    serviceButtons.forEach(button => {
        button.addEventListener('click', function() {
            const serviceType = this.getAttribute('data-service');
            const serviceSelect = document.getElementById('service-type');
            
            if (serviceSelect) {
                serviceSelect.value = serviceType;
                
                // Scroll to booking form
                const bookingForm = document.getElementById('booking-form');
                if (bookingForm) {
                    bookingForm.scrollIntoView({ behavior: 'smooth', block: 'start' });
                    
                    // Focus on location input after scroll
                    setTimeout(() => {
                        document.getElementById('location').focus();
                    }, 500);
                }
            }
        });
    });
}

// ===================================
// TESTIMONIALS CAROUSEL
// ===================================
function initTestimonialsCarousel() {
    const testimonials = document.querySelectorAll('.testimonial-card');
    const indicators = document.querySelectorAll('.carousel-indicators .carousel-indicator');
    const prevBtn = document.querySelector('.testimonials-carousel .carousel-nav.prev');
    const nextBtn = document.querySelector('.testimonials-carousel .carousel-nav.next');
    
    if (!testimonials.length) return;
    
    let currentIndex = 0;
    const totalTestimonials = testimonials.length;
    let autoplayInterval;
    
    // Show specific testimonial
    function showTestimonial(index) {
        testimonials.forEach(card => card.classList.remove('active'));
        indicators.forEach(indicator => indicator.classList.remove('active'));
        
        testimonials[index].classList.add('active');
        indicators[index].classList.add('active');
        
        currentIndex = index;
    }
    
    // Next testimonial
    function nextTestimonial() {
        const next = (currentIndex + 1) % totalTestimonials;
        showTestimonial(next);
    }
    
    // Previous testimonial
    function prevTestimonial() {
        const prev = (currentIndex - 1 + totalTestimonials) % totalTestimonials;
        showTestimonial(prev);
    }
    
    // Auto play
    function startAutoplay() {
        autoplayInterval = setInterval(nextTestimonial, 6000);
    }
    
    function stopAutoplay() {
        clearInterval(autoplayInterval);
    }
    
    // Event listeners
    if (prevBtn) {
        prevBtn.addEventListener('click', () => {
            prevTestimonial();
            stopAutoplay();
            startAutoplay();
        });
    }
    
    if (nextBtn) {
        nextBtn.addEventListener('click', () => {
            nextTestimonial();
            stopAutoplay();
            startAutoplay();
        });
    }
    
    // Indicator clicks
    indicators.forEach((indicator, index) => {
        indicator.addEventListener('click', () => {
            showTestimonial(index);
            stopAutoplay();
            startAutoplay();
        });
    });
    
    // Keyboard navigation
    const carouselContainer = document.querySelector('.testimonials-carousel');
    if (carouselContainer) {
        carouselContainer.addEventListener('keydown', (e) => {
            if (e.key === 'ArrowLeft') prevTestimonial();
            if (e.key === 'ArrowRight') nextTestimonial();
        });
        
        // Pause on hover
        carouselContainer.addEventListener('mouseenter', stopAutoplay);
        carouselContainer.addEventListener('mouseleave', startAutoplay);
    }
    
    // Start autoplay
    startAutoplay();
}

// ===================================
// NEWSLETTER FORM HANDLER
// ===================================
function initNewsletterForm() {
    const newsletterForm = document.getElementById('newsletterForm');
    
    if (!newsletterForm) return;
    
    newsletterForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        const emailInput = document.getElementById('newsletter-email');
        const email = emailInput.value;
        
        // Call the subscription handler
        onSubscribeEmail(email);
    });
}

/**
 * NEWSLETTER SUBSCRIPTION HANDLER
 * Replace this function with your actual API call
 * @param {string} email - The subscriber's email address
 */
function onSubscribeEmail(email) {
    console.log('Newsletter subscription:', email);
    
    // TODO: Replace with actual API endpoint
    // Example:
    // fetch('/api/newsletter/subscribe', {
    //     method: 'POST',
    //     headers: {
    //         'Content-Type': 'application/json',
    //     },
    //     body: JSON.stringify({ email: email })
    // })
    // .then(response => response.json())
    // .then(data => {
    //     alert('Successfully subscribed! Check your email for confirmation.');
    //     document.getElementById('newsletter-email').value = '';
    // })
    // .catch(error => {
    //     console.error('Subscription error:', error);
    //     alert('Sorry, there was an error. Please try again.');
    // });
    
    // Temporary success message
    alert(`Thank you for subscribing!\n\nWe've sent a confirmation email to: ${email}`);
    
    // Reset form
    document.getElementById('newsletterForm').reset();
}

// ===================================
// SCROLL REVEAL ANIMATION
// Fade in elements as they come into view
// ===================================
function initScrollReveal() {
    const revealElements = document.querySelectorAll('.service-card, .feature-item, .partner-logo');
    
    if (!revealElements.length) return;
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry, index) => {
            if (entry.isIntersecting) {
                setTimeout(() => {
                    entry.target.classList.add('reveal', 'active');
                }, index * 100); // Stagger animation
                observer.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    });
    
    revealElements.forEach(element => {
        element.classList.add('reveal');
        observer.observe(element);
    });
}

// ===================================
// SMOOTH SCROLL FOR ANCHOR LINKS
// ===================================
function initSmoothScroll() {
    const anchorLinks = document.querySelectorAll('a[href^="#"]');
    
    anchorLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            
            // Ignore empty anchors
            if (href === '#') return;
            
            const target = document.querySelector(href);
            
            if (target) {
                e.preventDefault();
                const offsetTop = target.offsetTop - 80; // Account for sticky header
                
                window.scrollTo({
                    top: offsetTop,
                    behavior: 'smooth'
                });
                
                // Update URL without jumping
                history.pushState(null, null, href);
                
                // Focus on target for accessibility
                target.setAttribute('tabindex', '-1');
                target.focus();
            }
        });
    });
}

// ===================================
// HEADER SCROLL EFFECT (Optional)
// Add shadow to header on scroll
// ===================================
window.addEventListener('scroll', function() {
    const header = document.querySelector('.header');
    if (!header) return;
    
    if (window.scrollY > 50) {
        header.style.boxShadow = '0 4px 12px rgba(0, 0, 0, 0.1)';
    } else {
        header.style.boxShadow = '0 2px 4px rgba(0, 0, 0, 0.1)';
    }
});

// ===================================
// UTILITY FUNCTIONS
// ===================================

/**
 * Debounce function to limit function calls
 * @param {Function} func - Function to debounce
 * @param {number} wait - Wait time in milliseconds
 */
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

/**
 * Format date to readable string
 * @param {string} dateString - Date string to format
 */
function formatDate(dateString) {
    const options = { year: 'numeric', month: 'long', day: 'numeric' };
    return new Date(dateString).toLocaleDateString(undefined, options);
}

// ===================================
// CONSOLE WELCOME MESSAGE
// ===================================
console.log('%cWelcome to Volaria! ✈️', 'color: #E5007D; font-size: 20px; font-weight: bold;');
console.log('%cBuilt with ❤️ for unforgettable travel experiences', 'color: #0D0D5B; font-size: 14px;');


// ===================================
// CONTACT PAGE SPECIFIC FUNCTIONALITY
// ===================================

document.addEventListener('DOMContentLoaded', function() {
    // Initialize contact page features if on contact page
    if (document.getElementById('contactForm')) {
        initContactForm();
        initFAQAccordion();
        initCharacterCounter();
        initLiveChat();
    }
});

// ===================================
// CONTACT FORM HANDLER
// ===================================
function initContactForm() {
    const contactForm = document.getElementById('contactForm');
    
    if (!contactForm) return;
    
    contactForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        // Get form data
        const formData = {
            name: document.getElementById('contact-name').value,
            email: document.getElementById('contact-email').value,
            phone: document.getElementById('contact-phone').value,
            subject: document.getElementById('contact-subject').value,
            message: document.getElementById('contact-message').value,
            newsletter: document.getElementById('contact-newsletter').checked,
            privacy: document.getElementById('contact-privacy').checked
        };
        
        // Validate
        if (!formData.privacy) {
            showFormMessage('Please agree to the privacy policy', 'error');
            return;
        }
        
        // Show loading state
        const submitBtn = document.getElementById('contactSubmitBtn');
        const btnText = submitBtn.querySelector('.btn-text');
        const btnLoader = submitBtn.querySelector('.btn-loader');
        
        submitBtn.disabled = true;
        btnText.style.display = 'none';
        btnLoader.style.display = 'inline-block';
        
        // Call submission handler
        handleContactSubmit(formData)
            .then(() => {
                showFormMessage('Thank you! Your message has been sent successfully. We\'ll get back to you within 24 hours.', 'success');
                contactForm.reset();
                document.getElementById('charCount').textContent = '0';
            })
            .catch((error) => {
                showFormMessage('Sorry, there was an error sending your message. Please try again or contact us directly.', 'error');
                console.error('Contact form error:', error);
            })
            .finally(() => {
                submitBtn.disabled = false;
                btnText.style.display = 'inline';
                btnLoader.style.display = 'none';
            });
    });
}

/**
 * CONTACT FORM SUBMISSION HANDLER
 * Replace this with your actual API call
 * @param {Object} formData - The contact form data
 */
function handleContactSubmit(formData) {
    return new Promise((resolve, reject) => {
        // Simulate API call
        setTimeout(() => {
            console.log('Contact form submitted:', formData);
            
            // TODO: Replace with actual API endpoint
            // Example:
            // fetch('/api/contact', {
            //     method: 'POST',
            //     headers: {
            //         'Content-Type': 'application/json',
            //     },
            //     body: JSON.stringify(formData)
            // })
            // .then(response => response.json())
            // .then(data => resolve(data))
            // .catch(error => reject(error));
            
            resolve({ success: true });
        }, 2000);
    });
}

/**
 * Show form message
 */
function showFormMessage(message, type) {
    const messageEl = document.getElementById('contactFormMessage');
    messageEl.textContent = message;
    messageEl.className = `form-message ${type}`;
    messageEl.style.display = 'block';
    
    // Scroll to message
    messageEl.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    
    // Auto-hide success messages after 5 seconds
    if (type === 'success') {
        setTimeout(() => {
            messageEl.style.display = 'none';
        }, 5000);
    }
}

// ===================================
// FAQ ACCORDION
// ===================================
function initFAQAccordion() {
    const faqItems = document.querySelectorAll('.faq-item');
    
    faqItems.forEach(item => {
        const question = item.querySelector('.faq-question');
        const answer = item.querySelector('.faq-answer');
        
        question.addEventListener('click', () => {
            const isExpanded = question.getAttribute('aria-expanded') === 'true';
            
            // Close all other FAQs
            faqItems.forEach(otherItem => {
                const otherQuestion = otherItem.querySelector('.faq-question');
                const otherAnswer = otherItem.querySelector('.faq-answer');
                
                if (otherItem !== item) {
                    otherQuestion.setAttribute('aria-expanded', 'false');
                    otherAnswer.style.maxHeight = '0';
                }
            });
            
            // Toggle current FAQ
            question.setAttribute('aria-expanded', !isExpanded);
            
            if (!isExpanded) {
                answer.style.maxHeight = answer.scrollHeight + 'px';
            } else {
                answer.style.maxHeight = '0';
            }
        });
    });
}

// ===================================
// CHARACTER COUNTER FOR MESSAGE
// ===================================
function initCharacterCounter() {
    const messageTextarea = document.getElementById('contact-message');
    const charCount = document.getElementById('charCount');
    
    if (!messageTextarea || !charCount) return;
    
    messageTextarea.addEventListener('input', function() {
        const count = this.value.length;
        charCount.textContent = count;
        
        // Change color when approaching limit
        if (count > 900) {
            charCount.style.color = '#DC3545';
        } else if (count > 700) {
            charCount.style.color = '#FFC107';
        } else {
            charCount.style.color = 'var(--color-gray)';
        }
        
        // Prevent exceeding limit
        if (count > 1000) {
            this.value = this.value.substring(0, 1000);
            charCount.textContent = '1000';
        }
    });
}

// ===================================
// LIVE CHAT SIMULATION
// ===================================
function initLiveChat() {
    const liveChatBtn = document.getElementById('liveChatBtn');
    
    if (!liveChatBtn) return;
    
    liveChatBtn.addEventListener('click', function(e) {
        e.preventDefault();
        
        // TODO: Replace with actual live chat integration
        // Examples: Intercom, Drift, Tawk.to, Zendesk Chat
        
        alert('Live chat is currently unavailable. Please send us a message using the contact form or call us at +234 916 137 3933.');
        
        // Example integration:
        // if (window.Intercom) {
        //     window.Intercom('show');
        // }
    });
}



// ===================================
// GALLERY PAGE JAVASCRIPT
// ===================================

document.addEventListener('DOMContentLoaded', function() {
    if (document.querySelector('.gallery-section')) {
        initGalleryFilter();
        initLightbox();
        initLoadMore();
    }
});

// ===================================
// GALLERY FILTER
// ===================================
function initGalleryFilter() {
    const filterBtns = document.querySelectorAll('.filter-btn');
    const galleryItems = document.querySelectorAll('.gallery-item');
    
    filterBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            const filter = this.getAttribute('data-filter');
            
            // Update active button
            filterBtns.forEach(b => b.classList.remove('active'));
            this.classList.add('active');
            
            // Filter gallery items
            galleryItems.forEach((item, index) => {
                const category = item.getAttribute('data-category');
                
                if (filter === 'all' || category === filter) {
                    item.classList.remove('hidden');
                    item.style.animation = `galleryFadeIn 0.5s ease ${index * 0.05}s backwards`;
                } else {
                    item.classList.add('hidden');
                }
            });
        });
    });
}

// ===================================
// LIGHTBOX FUNCTIONALITY
// ===================================
function initLightbox() {
    const lightbox = document.getElementById('lightbox');
    const lightboxImage = document.getElementById('lightboxImage');
    const lightboxTitle = document.getElementById('lightboxTitle');
    const lightboxDescription = document.getElementById('lightboxDescription');
    const closeBtn = document.querySelector('.lightbox-close');
    const prevBtn = document.querySelector('.lightbox-prev');
    const nextBtn = document.querySelector('.lightbox-next');
    const galleryItems = document.querySelectorAll('.gallery-item');
    
    let currentIndex = 0;
    let visibleItems = [];
    
    // Open lightbox when clicking gallery items
    galleryItems.forEach((item, index) => {
        item.addEventListener('click', function() {
            // Get all visible (non-hidden) items
            visibleItems = Array.from(galleryItems).filter(item => !item.classList.contains('hidden'));
            currentIndex = visibleItems.indexOf(item);
            
            showLightbox(item);
        });
    });
    
    // Close lightbox
    closeBtn.addEventListener('click', closeLightbox);
    lightbox.addEventListener('click', function(e) {
        if (e.target === lightbox) {
            closeLightbox();
        }
    });
    
    // Navigation
    prevBtn.addEventListener('click', function(e) {
        e.stopPropagation();
        showPrevious();
    });
    
    nextBtn.addEventListener('click', function(e) {
        e.stopPropagation();
        showNext();
    });
    
    // Keyboard navigation
    document.addEventListener('keydown', function(e) {
        if (!lightbox.classList.contains('active')) return;
        
        if (e.key === 'Escape') closeLightbox();
        if (e.key === 'ArrowLeft') showPrevious();
        if (e.key === 'ArrowRight') showNext();
    });
    
    function showLightbox(item) {
        const img = item.querySelector('img');
        const title = item.querySelector('.gallery-info h3').textContent;
        const description = item.querySelector('.gallery-info p').textContent;
        
        lightboxImage.src = img.src;
        lightboxImage.alt = img.alt;
        lightboxTitle.textContent = title;
        lightboxDescription.textContent = description;
        
        lightbox.classList.add('active');
        document.body.style.overflow = 'hidden';
    }
    
    function closeLightbox() {
        lightbox.classList.remove('active');
        document.body.style.overflow = '';
    }
    
    function showPrevious() {
        currentIndex = (currentIndex - 1 + visibleItems.length) % visibleItems.length;
        showLightbox(visibleItems[currentIndex]);
    }
    
    function showNext() {
        currentIndex = (currentIndex + 1) % visibleItems.length;
        showLightbox(visibleItems[currentIndex]);
    }
}

// ===================================
// LOAD MORE FUNCTIONALITY
// ===================================
function initLoadMore() {
    const loadMoreBtn = document.getElementById('loadMoreBtn');
    
    if (!loadMoreBtn) return;
    
    loadMoreBtn.addEventListener('click', function() {
        // Simulate loading more images
        const galleryGrid = document.querySelector('.gallery-grid');
        const newItems = 6;
        
        // Show loading state
        loadMoreBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Loading...';
        loadMoreBtn.disabled = true;
        
        // Simulate API call delay
        setTimeout(() => {
            // In a real application, you would fetch more images from your API here
            alert('In a production environment, this would load more gallery images from your database.');
            
            // Reset button
            loadMoreBtn.innerHTML = '<i class="fas fa-plus-circle"></i> Load More';
            loadMoreBtn.disabled = false;
        }, 1000);
    });
}


// ===================================
// SERVICES PAGE JAVASCRIPT
// ===================================

document.addEventListener('DOMContentLoaded', function() {
    if (document.querySelector('.services-overview')) {
        initServicesCounters();
        initBookingModal();
        initServiceAnchors();
    }
});

// ===================================
// SERVICES COUNTERS ANIMATION
// ===================================
function initServicesCounters() {
    const counters = document.querySelectorAll('.stat-number');
    
    if (!counters.length) return;
    
    let hasAnimated = false;
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting && !hasAnimated) {
                hasAnimated = true;
                animateServiceCounters();
            }
        });
    }, { threshold: 0.5 });
    
    observer.observe(document.querySelector('.services-stats'));
    
    function animateServiceCounters() {
        counters.forEach(counter => {
            const target = parseInt(counter.getAttribute('data-target'));
            const duration = 2000;
            const increment = target / (duration / 16);
            let current = 0;
            
            const updateCounter = () => {
                current += increment;
                if (current < target) {
                    counter.textContent = Math.floor(current);
                    requestAnimationFrame(updateCounter);
                } else {
                    counter.textContent = target;
                }
            };
            
            updateCounter();
        });
    }
}

// ===================================
// BOOKING MODAL
// ===================================
function initBookingModal() {
    const modal = document.getElementById('bookingModal');
    const modalOverlay = modal.querySelector('.modal-overlay');
    const closeBtn = modal.querySelector('.modal-close');
    const form = document.getElementById('modalBookingForm');
    
    // Close modal function
    window.closeBookingModal = function() {
        modal.classList.remove('active');
        document.body.style.overflow = '';
    };
    
    // Open modal function
    window.openBookingModal = function(serviceType) {
        modal.classList.add('active');
        document.body.style.overflow = 'hidden';
        
        // Pre-select service type if provided
        if (serviceType && serviceType !== 'general') {
            document.getElementById('modal-service').value = serviceType;
        }
        
        // Set minimum date to today
        const today = new Date().toISOString().split('T')[0];
        document.getElementById('modal-checkin').setAttribute('min', today);
    };
    
    // Close on overlay click
    modalOverlay.addEventListener('click', closeBookingModal);
    
    // Close on close button
    closeBtn.addEventListener('click', closeBookingModal);
    
    // Close on escape key
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && modal.classList.contains('active')) {
            closeBookingModal();
        }
    });
    
    // Form submission
    form.addEventListener('submit', function(e) {
        e.preventDefault();
        
        const formData = {
            service: document.getElementById('modal-service').value,
            name: document.getElementById('modal-name').value,
            email: document.getElementById('modal-email').value,
            phone: document.getElementById('modal-phone').value,
            guests: document.getElementById('modal-guests').value,
            date: document.getElementById('modal-checkin').value,
            budget: document.getElementById('modal-budget').value,
            message: document.getElementById('modal-message').value
        };
        
        console.log('Booking inquiry submitted:', formData);
        
        // TODO: Replace with actual API call
        alert(`Thank you for your inquiry!\n\nService: ${formData.service}\nName: ${formData.name}\n\nOur team will contact you within 24 hours to discuss your booking.`);
        
        form.reset();
        closeBookingModal();
    });
}

// ===================================
// SMOOTH SCROLL TO SERVICE SECTIONS
// ===================================
function initServiceAnchors() {
    const serviceLinks = document.querySelectorAll('a[href^="#"]');
    
    serviceLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            
            if (href === '#' || href === '#!') return;
            
            const target = document.querySelector(href);
            
            if (target) {
                e.preventDefault();
                const offsetTop = target.offsetTop - 100;
                
                window.scrollTo({
                    top: offsetTop,
                    behavior: 'smooth'
                });
                
                history.pushState(null, null, href);
            }
        });
    });
}

// ===================================
// REVEAL ANIMATION ON SCROLL
// ===================================
const serviceDetails = document.querySelectorAll('.service-detail');
if (serviceDetails.length) {
    const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, {
        threshold: 0.1,
        rootMargin: '0px 0px -100px 0px'
    });
    
    serviceDetails.forEach(detail => {
        revealObserver.observe(detail);
    });
}


