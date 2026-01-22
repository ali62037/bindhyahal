/* ============================================
   BINDHYACHAL ACADEMY, RANCHI - JAVASCRIPT
   Author: Professional Frontend Developer
   Version: 1.0
   ============================================ */

// Wait for DOM to be fully loaded
document.addEventListener('DOMContentLoaded', function() {
    // Initialize all functions
    initMobileMenu();
    initScrollEffects();
    initFloatingButtons();
    initScrollToTop();
    initAnimations();
    initGallery();
    initForms();
    initTabs();
    initFAQ();
    
    // Lazy loading images
    initLazyLoading();
});

// ===== MOBILE MENU TOGGLE =====
function initMobileMenu() {
    const hamburger = document.getElementById('hamburger');
    const navMenu = document.getElementById('navMenu');
    
    if (hamburger && navMenu) {
        hamburger.addEventListener('click', function() {
            hamburger.classList.toggle('active');
            navMenu.classList.toggle('active');
            document.body.style.overflow = navMenu.classList.contains('active') ? 'hidden' : '';
        });
        
        // Close menu when clicking on a link
        const navLinks = document.querySelectorAll('.nav-link');
        navLinks.forEach(link => {
            link.addEventListener('click', () => {
                hamburger.classList.remove('active');
                navMenu.classList.remove('active');
                document.body.style.overflow = '';
            });
        });
        
        // Close menu when clicking outside
        document.addEventListener('click', function(event) {
            if (!hamburger.contains(event.target) && !navMenu.contains(event.target)) {
                hamburger.classList.remove('active');
                navMenu.classList.remove('active');
                document.body.style.overflow = '';
            }
        });
    }
    
    // Update active nav link based on current page
    updateActiveNavLink();
}

// Update active navigation link
function updateActiveNavLink() {
    const currentPage = window.location.pathname.split('/').pop() || 'index.html';
    const navLinks = document.querySelectorAll('.nav-link');
    
    navLinks.forEach(link => {
        const linkHref = link.getAttribute('href');
        if (linkHref === currentPage || 
            (currentPage === '' && linkHref === 'index.html') ||
            (currentPage.includes(linkHref.replace('.html', '')) && linkHref !== 'index.html')) {
            link.classList.add('active');
        } else {
            link.classList.remove('active');
        }
    });
}

// ===== SCROLL EFFECTS =====
function initScrollEffects() {
    // Sticky header on scroll
    const header = document.querySelector('.header');
    
    window.addEventListener('scroll', function() {
        if (window.scrollY > 100) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    });
    
    // Smooth scroll for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
            
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                window.scrollTo({
                    top: targetElement.offsetTop - 80,
                    behavior: 'smooth'
                });
            }
        });
    });
}

// ===== FLOATING BUTTONS =====
function initFloatingButtons() {
    const floatingBtns = document.querySelector('.floating-btns');
    
    if (floatingBtns) {
        let lastScrollTop = 0;
        
        window.addEventListener('scroll', function() {
            const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
            
            // Hide floating buttons when scrolling down, show when scrolling up
            if (scrollTop > lastScrollTop && scrollTop > 200) {
                floatingBtns.style.transform = 'translateY(100px)';
                floatingBtns.style.opacity = '0';
            } else {
                floatingBtns.style.transform = 'translateY(0)';
                floatingBtns.style.opacity = '1';
            }
            
            lastScrollTop = scrollTop;
        });
    }
}

// ===== SCROLL TO TOP BUTTON =====
function initScrollToTop() {
    const scrollTopBtn = document.getElementById('scrollTopBtn');
    
    if (scrollTopBtn) {
        window.addEventListener('scroll', function() {
            if (window.scrollY > 300) {
                scrollTopBtn.classList.add('visible');
            } else {
                scrollTopBtn.classList.remove('visible');
            }
        });
        
        scrollTopBtn.addEventListener('click', function() {
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        });
    }
}

// ===== SCROLL ANIMATIONS =====
function initAnimations() {
    // Initialize Intersection Observer for scroll animations
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.1
    };
    
    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                // Add animation class when element is in view
                if (entry.target.classList.contains('animate-on-scroll')) {
                    entry.target.classList.add('animated');
                }
                
                // Handle specific animation delays
                const delay = entry.target.getAttribute('data-animation-delay');
                if (delay) {
                    setTimeout(() => {
                        entry.target.style.opacity = '1';
                        entry.target.style.transform = 'translateY(0)';
                    }, parseInt(delay));
                }
            }
        });
    }, observerOptions);
    
    // Observe all elements with animation classes
    document.querySelectorAll('.animate-slide-up, .animate-fade-up, .animate-slide-left, .animate-slide-right').forEach(el => {
        // Set initial state for animated elements
        if (el.classList.contains('animate-slide-up')) {
            el.style.opacity = '0';
            el.style.transform = 'translateY(50px)';
        } else if (el.classList.contains('animate-fade-up')) {
            el.style.opacity = '0';
            el.style.transform = 'translateY(30px)';
        } else if (el.classList.contains('animate-slide-left')) {
            el.style.opacity = '0';
            el.style.transform = 'translateX(-50px)';
        } else if (el.classList.contains('animate-slide-right')) {
            el.style.opacity = '0';
            el.style.transform = 'translateX(50px)';
        }
        
        // Add animation class
        el.classList.add('animate-on-scroll');
        
        // Observe element
        observer.observe(el);
        
        // Animate after a small delay (for elements already in view on page load)
        setTimeout(() => {
            if (isElementInViewport(el)) {
                el.style.opacity = '1';
                el.style.transform = 'translate(0)';
            }
        }, 100);
    });
}

// Check if element is in viewport
function isElementInViewport(el) {
    const rect = el.getBoundingClientRect();
    return (
        rect.top >= 0 &&
        rect.left >= 0 &&
        rect.bottom <= (window.innerHeight || document.documentElement.clientHeight) &&
        rect.right <= (window.innerWidth || document.documentElement.clientWidth)
    );
}

// ===== GALLERY FUNCTIONALITY =====
function initGallery() {
    // Gallery filtering
    const filterButtons = document.querySelectorAll('.filter-btn');
    const galleryItems = document.querySelectorAll('.gallery-item');
    
    if (filterButtons.length > 0) {
        filterButtons.forEach(button => {
            button.addEventListener('click', function() {
                // Update active button
                filterButtons.forEach(btn => btn.classList.remove('active'));
                this.classList.add('active');
                
                const filterValue = this.getAttribute('data-filter');
                
                // Filter gallery items
                galleryItems.forEach(item => {
                    if (filterValue === 'all' || item.classList.contains(filterValue)) {
                        item.style.display = 'block';
                        // Add animation
                        item.style.animation = 'fadeIn 0.5s ease forwards';
                    } else {
                        item.style.display = 'none';
                    }
                });
            });
        });
    }
    
    // Lightbox functionality
    const galleryViewButtons = document.querySelectorAll('.gallery-view');
    const lightbox = document.getElementById('lightbox');
    const lightboxClose = document.getElementById('lightboxClose');
    const lightboxImg = document.getElementById('lightboxImg');
    const lightboxTitle = document.getElementById('lightboxTitle');
    const lightboxDesc = document.getElementById('lightboxDesc');
    const lightboxPrev = document.getElementById('lightboxPrev');
    const lightboxNext = document.getElementById('lightboxNext');
    
    let currentImageIndex = 0;
    const galleryImages = [];
    
    if (galleryViewButtons.length > 0) {
        // Collect all gallery images
        galleryItems.forEach((item, index) => {
            const img = item.querySelector('img');
            const title = item.querySelector('.gallery-text h3')?.textContent || '';
            const desc = item.querySelector('.gallery-text p')?.textContent || '';
            
            if (img) {
                galleryImages.push({
                    src: img.src,
                    title: title,
                    desc: desc,
                    index: index
                });
            }
        });
        
        // Open lightbox when clicking on gallery view button
        galleryViewButtons.forEach((button, index) => {
            button.addEventListener('click', function() {
                const parentItem = this.closest('.gallery-item');
                const img = parentItem.querySelector('img');
                const title = parentItem.querySelector('.gallery-text h3')?.textContent || '';
                const desc = parentItem.querySelector('.gallery-text p')?.textContent || '';
                
                currentImageIndex = index;
                openLightbox(img.src, title, desc);
            });
        });
        
        // Also open lightbox when clicking on gallery image
        galleryItems.forEach((item, index) => {
            item.addEventListener('click', function(e) {
                if (!e.target.classList.contains('gallery-view')) {
                    const img = item.querySelector('img');
                    const title = item.querySelector('.gallery-text h3')?.textContent || '';
                    const desc = item.querySelector('.gallery-text p')?.textContent || '';
                    
                    currentImageIndex = index;
                    openLightbox(img.src, title, desc);
                }
            });
        });
        
        // Close lightbox
        if (lightboxClose) {
            lightboxClose.addEventListener('click', closeLightbox);
        }
        
        // Close lightbox when clicking outside the image
        if (lightbox) {
            lightbox.addEventListener('click', function(e) {
                if (e.target === lightbox) {
                    closeLightbox();
                }
            });
        }
        
        // Navigation between images
        if (lightboxPrev) {
            lightboxPrev.addEventListener('click', showPrevImage);
        }
        
        if (lightboxNext) {
            lightboxNext.addEventListener('click', showNextImage);
        }
        
        // Keyboard navigation
        document.addEventListener('keydown', function(e) {
            if (lightbox.classList.contains('active')) {
                if (e.key === 'Escape') {
                    closeLightbox();
                } else if (e.key === 'ArrowLeft') {
                    showPrevImage();
                } else if (e.key === 'ArrowRight') {
                    showNextImage();
                }
            }
        });
    }
    
    // Load more photos button
    const loadMoreBtn = document.getElementById('loadMore');
    if (loadMoreBtn) {
        loadMoreBtn.addEventListener('click', function() {
            // In a real implementation, this would load more images from a server
            // For demo purposes, we'll just show an alert
            alert('In a real implementation, this would load more gallery images from the server.');
            
            // Simulate loading
            this.textContent = 'Loading...';
            this.disabled = true;
            
            setTimeout(() => {
                this.textContent = 'No More Photos';
                this.disabled = true;
                this.classList.remove('btn-outline');
                this.classList.add('btn-secondary');
            }, 1500);
        });
    }
    
    // Lightbox functions
    function openLightbox(src, title, desc) {
        if (lightbox && lightboxImg) {
            lightboxImg.src = src;
            lightboxTitle.textContent = title;
            lightboxDesc.textContent = desc;
            lightbox.classList.add('active');
            document.body.style.overflow = 'hidden';
        }
    }
    
    function closeLightbox() {
        if (lightbox) {
            lightbox.classList.remove('active');
            document.body.style.overflow = '';
        }
    }
    
    function showPrevImage() {
        currentImageIndex = (currentImageIndex - 1 + galleryImages.length) % galleryImages.length;
        updateLightboxImage();
    }
    
    function showNextImage() {
        currentImageIndex = (currentImageIndex + 1) % galleryImages.length;
        updateLightboxImage();
    }
    
    function updateLightboxImage() {
        const image = galleryImages[currentImageIndex];
        if (image && lightboxImg) {
            lightboxImg.src = image.src;
            lightboxTitle.textContent = image.title;
            lightboxDesc.textContent = image.desc;
        }
    }
}

// ===== FORM VALIDATION & HANDLING =====
function initForms() {
    // Admission form
    const admissionForm = document.getElementById('admissionForm');
    if (admissionForm) {
        admissionForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Basic validation
            const name = document.getElementById('name');
            const phone = document.getElementById('phone');
            const classSelect = document.getElementById('class');
            const courseSelect = document.getElementById('course');
            
            let isValid = true;
            
            // Reset error states
            [name, phone, classSelect, courseSelect].forEach(field => {
                field.style.borderColor = '';
            });
            
            // Validate name
            if (!name.value.trim()) {
                name.style.borderColor = 'var(--danger-color)';
                isValid = false;
            }
            
            // Validate phone (Indian mobile number)
            const phoneRegex = /^[6-9]\d{9}$/;
            if (!phoneRegex.test(phone.value.replace(/\D/g, ''))) {
                phone.style.borderColor = 'var(--danger-color)';
                isValid = false;
            }
            
            // Validate class selection
            if (!classSelect.value) {
                classSelect.style.borderColor = 'var(--danger-color)';
                isValid = false;
            }
            
            // Validate course selection
            if (!courseSelect.value) {
                courseSelect.style.borderColor = 'var(--danger-color)';
                isValid = false;
            }
            
            if (isValid) {
                // Show success message
                showFormSuccess('admissionForm', 'Thank you for your enrollment request! Our team will contact you within 24 hours.');
                
                // In a real implementation, you would submit the form data to a server here
                console.log('Admission form submitted:', {
                    name: name.value,
                    phone: phone.value,
                    email: document.getElementById('email').value,
                    class: classSelect.value,
                    course: courseSelect.value,
                    message: document.getElementById('message').value
                });
                
                // Reset form
                admissionForm.reset();
            } else {
                showFormError('admissionForm', 'Please fill in all required fields correctly.');
            }
        });
    }
    
    // Scholarship form
    const scholarshipForm = document.getElementById('scholarshipForm');
    if (scholarshipForm) {
        scholarshipForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Basic validation
            const name = document.getElementById('scholarshipName');
            const phone = document.getElementById('scholarshipPhone');
            const classSelect = document.getElementById('scholarshipClass');
            const targetSelect = document.getElementById('scholarshipTarget');
            const monthSelect = document.getElementById('scholarshipMonth');
            
            let isValid = true;
            
            // Reset error states
            [name, phone, classSelect, targetSelect, monthSelect].forEach(field => {
                field.style.borderColor = '';
            });
            
            // Validate name
            if (!name.value.trim()) {
                name.style.borderColor = 'var(--danger-color)';
                isValid = false;
            }
            
            // Validate phone (Indian mobile number)
            const phoneRegex = /^[6-9]\d{9}$/;
            if (!phoneRegex.test(phone.value.replace(/\D/g, ''))) {
                phone.style.borderColor = 'var(--danger-color)';
                isValid = false;
            }
            
            // Validate class selection
            if (!classSelect.value) {
                classSelect.style.borderColor = 'var(--danger-color)';
                isValid = false;
            }
            
            // Validate target selection
            if (!targetSelect.value) {
                targetSelect.style.borderColor = 'var(--danger-color)';
                isValid = false;
            }
            
            // Validate month selection
            if (!monthSelect.value) {
                monthSelect.style.borderColor = 'var(--danger-color)';
                isValid = false;
            }
            
            if (isValid) {
                // Show success message
                showFormSuccess('scholarshipForm', 'Thank you for registering for the scholarship test! You will receive a confirmation call with test details.');
                
                // In a real implementation, you would submit the form data to a server here
                console.log('Scholarship form submitted:', {
                    name: name.value,
                    phone: phone.value,
                    email: document.getElementById('scholarshipEmail').value,
                    class: classSelect.value,
                    target: targetSelect.value,
                    month: monthSelect.value
                });
                
                // Reset form
                scholarshipForm.reset();
            } else {
                showFormError('scholarshipForm', 'Please fill in all required fields correctly.');
            }
        });
    }
    
    // Contact form
    const contactForm = document.getElementById('contactForm');
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Basic validation
            const name = document.getElementById('contactName');
            const phone = document.getElementById('contactPhone');
            const email = document.getElementById('contactEmail');
            const subject = document.getElementById('contactSubject');
            const message = document.getElementById('contactMessage');
            
            let isValid = true;
            
            // Reset error states
            [name, phone, email, subject, message].forEach(field => {
                field.style.borderColor = '';
            });
            
            // Validate name
            if (!name.value.trim()) {
                name.style.borderColor = 'var(--danger-color)';
                isValid = false;
            }
            
            // Validate phone (Indian mobile number)
            const phoneRegex = /^[6-9]\d{9}$/;
            if (!phoneRegex.test(phone.value.replace(/\D/g, ''))) {
                phone.style.borderColor = 'var(--danger-color)';
                isValid = false;
            }
            
            // Validate email
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailRegex.test(email.value)) {
                email.style.borderColor = 'var(--danger-color)';
                isValid = false;
            }
            
            // Validate subject
            if (!subject.value) {
                subject.style.borderColor = 'var(--danger-color)';
                isValid = false;
            }
            
            // Validate message
            if (!message.value.trim()) {
                message.style.borderColor = 'var(--danger-color)';
                isValid = false;
            }
            
            if (isValid) {
                // Show success message
                showFormSuccess('contactForm', 'Thank you for your message! We will get back to you within 24 hours.');
                
                // In a real implementation, you would submit the form data to a server here
                console.log('Contact form submitted:', {
                    name: name.value,
                    phone: phone.value,
                    email: email.value,
                    subject: subject.value,
                    message: message.value
                });
                
                // Reset form
                contactForm.reset();
            } else {
                showFormError('contactForm', 'Please fill in all required fields correctly.');
            }
        });
    }
}

// Show form success message
function showFormSuccess(formId, message) {
    const form = document.getElementById(formId);
    const existingAlert = form.querySelector('.form-alert');
    
    if (existingAlert) {
        existingAlert.remove();
    }
    
    const alertDiv = document.createElement('div');
    alertDiv.className = 'form-alert success';
    alertDiv.innerHTML = `
        <i class="fas fa-check-circle"></i>
        <span>${message}</span>
    `;
    
    // Add styles
    alertDiv.style.cssText = `
        background-color: #d1fae5;
        color: #065f46;
        padding: 1rem;
        border-radius: 0.5rem;
        margin-bottom: 1.5rem;
        display: flex;
        align-items: center;
        gap: 0.75rem;
        border: 1px solid #a7f3d0;
    `;
    
    form.insertBefore(alertDiv, form.firstChild);
    
    // Remove alert after 5 seconds
    setTimeout(() => {
        alertDiv.remove();
    }, 5000);
}

// Show form error message
function showFormError(formId, message) {
    const form = document.getElementById(formId);
    const existingAlert = form.querySelector('.form-alert');
    
    if (existingAlert) {
        existingAlert.remove();
    }
    
    const alertDiv = document.createElement('div');
    alertDiv.className = 'form-alert error';
    alertDiv.innerHTML = `
        <i class="fas fa-exclamation-circle"></i>
        <span>${message}</span>
    `;
    
    // Add styles
    alertDiv.style.cssText = `
        background-color: #fee2e2;
        color: #991b1b;
        padding: 1rem;
        border-radius: 0.5rem;
        margin-bottom: 1.5rem;
        display: flex;
        align-items: center;
        gap: 0.75rem;
        border: 1px solid #fecaca;
    `;
    
    form.insertBefore(alertDiv, form.firstChild);
}

// ===== TAB FUNCTIONALITY =====
function initTabs() {
    const courseTabs = document.querySelectorAll('.course-tab');
    const courseContents = document.querySelectorAll('.course-content');
    
    if (courseTabs.length > 0) {
        courseTabs.forEach(tab => {
            tab.addEventListener('click', function() {
                const tabId = this.getAttribute('data-tab');
                
                // Update active tab
                courseTabs.forEach(t => t.classList.remove('active'));
                this.classList.add('active');
                
                // Show corresponding content
                courseContents.forEach(content => {
                    content.classList.remove('active');
                    if (content.id === tabId) {
                        content.classList.add('active');
                    }
                });
            });
        });
    }
}

// ===== FAQ ACCORDION =====
function initFAQ() {
    const faqQuestions = document.querySelectorAll('.faq-question');
    
    if (faqQuestions.length > 0) {
        faqQuestions.forEach(question => {
            question.addEventListener('click', function() {
                // Toggle active class on question
                this.classList.toggle('active');
                
                // Toggle answer visibility
                const answer = this.nextElementSibling;
                if (answer.classList.contains('active')) {
                    answer.classList.remove('active');
                    answer.style.maxHeight = null;
                } else {
                    answer.classList.add('active');
                    answer.style.maxHeight = answer.scrollHeight + 'px';
                }
                
                // Close other FAQs
                faqQuestions.forEach(otherQuestion => {
                    if (otherQuestion !== this && otherQuestion.classList.contains('active')) {
                        otherQuestion.classList.remove('active');
                        const otherAnswer = otherQuestion.nextElementSibling;
                        otherAnswer.classList.remove('active');
                        otherAnswer.style.maxHeight = null;
                    }
                });
            });
        });
    }
}

// ===== LAZY LOADING IMAGES =====
function initLazyLoading() {
    // Check if Intersection Observer is supported
    if ('IntersectionObserver' in window) {
        const imageObserver = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const img = entry.target;
                    const src = img.getAttribute('data-src');
                    
                    if (src) {
                        img.src = src;
                        img.classList.remove('lazy');
                        observer.unobserve(img);
                    }
                }
            });
        });
        
        // Observe all lazy images
        document.querySelectorAll('img.lazy').forEach(img => {
            imageObserver.observe(img);
        });
    } else {
        // Fallback for older browsers
        document.querySelectorAll('img.lazy').forEach(img => {
            const src = img.getAttribute('data-src');
            if (src) {
                img.src = src;
                img.classList.remove('lazy');
            }
        });
    }
}

// ===== UTILITY FUNCTIONS =====
// Add CSS for animations
const style = document.createElement('style');
style.textContent = `
    @keyframes fadeIn {
        from { opacity: 0; }
        to { opacity: 1; }
    }
    
    .animate-on-scroll {
        transition: opacity 0.8s ease, transform 0.8s ease;
    }
    
    .animate-on-scroll.animated {
        opacity: 1 !important;
        transform: translate(0) !important;
    }
`;
document.head.appendChild(style);