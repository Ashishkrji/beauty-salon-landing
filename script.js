// Custom JavaScript for Beauty Salon Landing Page

// Initialize tooltips
document.addEventListener('DOMContentLoaded', function() {
    // Initialize Bootstrap tooltips
    var tooltipTriggerList = [].slice.call(document.querySelectorAll('[data-bs-toggle="tooltip"]'))
    var tooltipList = tooltipTriggerList.map(function (tooltipTriggerEl) {
        return new bootstrap.Tooltip(tooltipTriggerEl)
    })
    
    // Form submission handling
    const contactForm = document.getElementById('contactForm');
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            submitContactForm();
        });
    }
    
    // Newsletter form handling
    const newsletterForm = document.getElementById('newsletterForm');
    if (newsletterForm) {
        newsletterForm.addEventListener('submit', function(e) {
            e.preventDefault();
            submitNewsletterForm();
        });
    }
    
    // Add animation to elements when they come into view
    animateOnScroll();
    
    // Add smooth scrolling for all anchor links
    addSmoothScrolling();
    
    // Set min date for appointment booking
    setMinDate();
    
    // Add navbar scroll effect
    addNavbarScrollEffect();
});

// Handle contact form submission
function submitContactForm() {
    const name = document.getElementById('name').value;
    const email = document.getElementById('email').value;
    const phone = document.getElementById('phone').value;
    const service = document.getElementById('service').value;
    const message = document.getElementById('message').value;
    
    // Simple validation
    if (!name || !email || !phone || !service) {
        alert('Please fill in all required fields.');
        return;
    }
    
    // Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
        alert('Please enter a valid email address.');
        return;
    }
    
    // Phone validation (simple)
    const phoneRegex = /^[0-9\s\-\(\)]+$/;
    if (!phoneRegex.test(phone)) {
        alert('Please enter a valid phone number.');
        return;
    }
    
    // In a real application, you would send this data to a server
    console.log('Appointment Booking:', { name, email, phone, service, message });
    
    // Show success message
    alert('Thank you for booking an appointment! We will confirm your booking shortly.');
    
    // Reset form
    document.getElementById('contactForm').reset();
}

// Handle newsletter form submission
function submitNewsletterForm() {
    const emailInput = document.querySelector('#newsletterForm input[type="email"]');
    const email = emailInput.value;
    
    // Simple validation
    if (!email) {
        alert('Please enter your email address.');
        return;
    }
    
    // Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
        alert('Please enter a valid email address.');
        return;
    }
    
    // In a real application, you would send this data to a server
    console.log('Newsletter Subscription:', { email });
    
    // Show success message
    alert('Thank you for subscribing to our newsletter! You will receive our next beauty tips and special offers.');
    
    // Reset form
    document.getElementById('newsletterForm').reset();
}

// Add animation when elements come into view
function animateOnScroll() {
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('fadeInUp');
            }
        });
    }, {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    });
    
    // Observe elements with animation
    document.querySelectorAll('section').forEach(section => {
        observer.observe(section);
    });
    
    document.querySelectorAll('.card').forEach(card => {
        observer.observe(card);
    });
    
    document.querySelectorAll('.gallery-item').forEach(item => {
        observer.observe(item);
    });
}

// Add smooth scrolling for anchor links
function addSmoothScrolling() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
            
            const target = document.querySelector(targetId);
            if (target) {
                window.scrollTo({
                    top: target.offsetTop - 70,
                    behavior: 'smooth'
                });
            }
        });
    });
}

// Function to scroll to a specific section
function scrollToSection(sectionId) {
    const target = document.getElementById(sectionId);
    if (target) {
        window.scrollTo({
            top: target.offsetTop - 70,
            behavior: 'smooth'
        });
    }
}

// Set minimum date for appointment booking to today
function setMinDate() {
    const today = new Date().toISOString().split('T')[0];
    const dateInput = document.getElementById('date');
    if (dateInput) {
        dateInput.setAttribute('min', today);
    }
}

// Add navbar scroll effect
function addNavbarScrollEffect() {
    window.addEventListener('scroll', function() {
        const navbar = document.querySelector('.navbar');
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });
}

// Add CSS for navbar transition effect
const style = document.createElement('style');
style.innerHTML = `
    .navbar-transition {
        transition: all 0.3s ease;
    }
    
    .navbar.scrolled {
        background-color: rgba(255, 255, 255, 0.98) !important;
        box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);
    }
`;
document.head.appendChild(style);