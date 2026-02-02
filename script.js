// Car Transport Services Dubai - JavaScript Functionality

document.addEventListener('DOMContentLoaded', function() {
    // Initialize all functionality when DOM is loaded
    initScrollAnimations();
    initClickTracking();
    initResponsiveMenu();
    initServiceCards();
    initEmergencyFeatures();
    initSEOTracking();
});

// Scroll animations for better user experience
function initScrollAnimations() {
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    });

    // Animate service cards
    document.querySelectorAll('.service-card').forEach(card => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(30px)';
        card.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(card);
    });

    // Animate feature cards
    document.querySelectorAll('.feature').forEach(feature => {
        feature.style.opacity = '0';
        feature.style.transform = 'translateY(30px)';
        feature.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(feature);
    });

    // Animate area items
    document.querySelectorAll('.area-item').forEach((item, index) => {
        item.style.opacity = '0';
        item.style.transform = 'translateY(20px)';
        item.style.transition = `opacity 0.4s ease ${index * 0.1}s, transform 0.4s ease ${index * 0.1}s`;
        observer.observe(item);
    });
}

// Track button clicks for analytics
function initClickTracking() {
    // Track phone call clicks
    document.querySelectorAll('a[href^="tel:"]').forEach(link => {
        link.addEventListener('click', function() {
            console.log('Phone call initiated:', this.href);
            // You can add Google Analytics or other tracking here
            if (typeof gtag !== 'undefined') {
                gtag('event', 'phone_call', {
                    'event_category': 'contact',
                    'event_label': 'phone_click'
                });
            }
        });
    });

    // Track WhatsApp clicks
    document.querySelectorAll('a[href*="wa.me"]').forEach(link => {
        link.addEventListener('click', function() {
            console.log('WhatsApp message initiated:', this.href);
            if (typeof gtag !== 'undefined') {
                gtag('event', 'whatsapp_click', {
                    'event_category': 'contact',
                    'event_label': 'whatsapp_click'
                });
            }
        });
    });
}

// Enhanced mobile menu functionality
function initResponsiveMenu() {
    const navbar = document.querySelector('.navbar');
    let lastScrollY = window.scrollY;

    // Hide/show navbar on scroll for mobile
    window.addEventListener('scroll', () => {
        if (window.innerWidth <= 768) {
            if (window.scrollY > lastScrollY && window.scrollY > 100) {
                navbar.style.transform = 'translateY(-100%)';
            } else {
                navbar.style.transform = 'translateY(0)';
            }
            lastScrollY = window.scrollY;
        }
    });

    // Reset navbar position on resize
    window.addEventListener('resize', () => {
        navbar.style.transform = 'translateY(0)';
    });
}

// Service cards interactive features
function initServiceCards() {
    const serviceCards = document.querySelectorAll('.service-card');
    
    serviceCards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-15px) scale(1.02)';
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0) scale(1)';
        });
        
        // Add click interaction for mobile
        card.addEventListener('click', function() {
            // Highlight the service for mobile users
            serviceCards.forEach(c => c.style.border = '1px solid #f1f1f1');
            this.style.border = '2px solid #007bff';
            
            // Auto-scroll to contact section after a brief delay
            setTimeout(() => {
                document.querySelector('#contact').scrollIntoView({
                    behavior: 'smooth'
                });
            }, 500);
        });
    });
}

// Emergency contact features
function initEmergencyFeatures() {
    // Emergency button pulsing animation
    const emergencyBtn = document.querySelector('.emergency-btn');
    if (emergencyBtn) {
        setInterval(() => {
            emergencyBtn.style.transform = 'scale(1.05)';
            setTimeout(() => {
                emergencyBtn.style.transform = 'scale(1)';
            }, 200);
        }, 3000);
    }

    // Floating buttons enhanced animation
    const floatingButtons = document.querySelectorAll('.floating-call, .floating-whatsapp');
    floatingButtons.forEach(btn => {
        btn.addEventListener('mouseenter', function() {
            this.style.transform = 'scale(1.2) rotate(10deg)';
        });
        
        btn.addEventListener('mouseleave', function() {
            this.style.transform = 'scale(1) rotate(0deg)';
        });
    });
}

// SEO and performance tracking
function initSEOTracking() {
    // Track page load time
    window.addEventListener('load', function() {
        const loadTime = performance.timing.loadEventEnd - performance.timing.navigationStart;
        console.log('Page load time:', loadTime + 'ms');
        
        if (typeof gtag !== 'undefined') {
            gtag('event', 'page_load_time', {
                'event_category': 'performance',
                'value': Math.round(loadTime)
            });
        }
    });

    // Track scroll depth for SEO analytics
    let maxScroll = 0;
    window.addEventListener('scroll', function() {
        const scrollPercent = Math.round((window.scrollY / (document.body.scrollHeight - window.innerHeight)) * 100);
        if (scrollPercent > maxScroll) {
            maxScroll = scrollPercent;
        }
    });

    // Send scroll depth when user leaves page
    window.addEventListener('beforeunload', function() {
        if (typeof gtag !== 'undefined' && maxScroll > 0) {
            gtag('event', 'scroll_depth', {
                'event_category': 'engagement',
                'value': maxScroll
            });
        }
    });
}

// Utility functions for better UX
function smoothScrollToSection(sectionId) {
    const section = document.querySelector(sectionId);
    if (section) {
        section.scrollIntoView({
            behavior: 'smooth',
            block: 'start'
        });
    }
}

// Area selection functionality
document.addEventListener('DOMContentLoaded', function() {
    const areaItems = document.querySelectorAll('.area-item');
    
    areaItems.forEach(item => {
        item.addEventListener('click', function() {
            // Get the area name
            const areaName = this.textContent.trim();
            
            // Create WhatsApp message with area information
            const message = `مرحبا، أحتاج خدمة سطحة في منطقة ${areaName} في دبي`;
            const whatsappUrl = `https://wa.me/971561309910?text=${encodeURIComponent(message)}`;
            
            // Open WhatsApp with pre-filled message
            window.open(whatsappUrl, '_blank');
            
            // Visual feedback
            this.style.background = '#28a745';
            this.style.color = 'white';
            
            setTimeout(() => {
                this.style.background = '';
                this.style.color = '';
            }, 1000);
        });
    });
});

// Contact form enhancement (if you add a contact form later)
function enhanceContactForm() {
    const contactForm = document.querySelector('#contact-form');
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Get form data
            const formData = new FormData(this);
            const message = `طلب خدمة جديد:\nالاسم: ${formData.get('name')}\nالهاتف: ${formData.get('phone')}\nالموقع: ${formData.get('location')}\nالوصف: ${formData.get('description')}`;
            
            // Send via WhatsApp
            const whatsappUrl = `https://wa.me/971561309910?text=${encodeURIComponent(message)}`;
            window.open(whatsappUrl, '_blank');
        });
    }
}

// Performance optimization
function optimizeImages() {
    // Lazy loading for images when you add them
    const images = document.querySelectorAll('img[data-src]');
    const imageObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.src = img.dataset.src;
                img.classList.remove('lazy');
                imageObserver.unobserve(img);
            }
        });
    });

    images.forEach(img => imageObserver.observe(img));
}

// Initialize page visibility API for better analytics
document.addEventListener('visibilitychange', function() {
    if (document.visibilityState === 'visible') {
        console.log('User returned to page');
        if (typeof gtag !== 'undefined') {
            gtag('event', 'page_return', {
                'event_category': 'engagement'
            });
        }
    }
});

// Service worker registration for PWA capabilities (future enhancement)
if ('serviceWorker' in navigator) {
    window.addEventListener('load', function() {
        navigator.serviceWorker.register('/sw.js')
            .then(function(registration) {
                console.log('ServiceWorker registration successful');
            })
            .catch(function(err) {
                console.log('ServiceWorker registration failed');
            });
    });
}

// Emergency alert system
function showEmergencyAlert() {
    const alertDiv = document.createElement('div');
    alertDiv.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: #dc3545;
        color: white;
        padding: 15px 20px;
        border-radius: 10px;
        z-index: 10000;
        box-shadow: 0 4px 20px rgba(0,0,0,0.3);
        animation: slideIn 0.5s ease;
    `;
    alertDiv.innerHTML = `
        <strong>خدمة طوارئ متاحة 24/7</strong><br>
        اتصل الآن: <a href="tel:+971561309910" style="color: #fff; text-decoration: underline;">0561309910</a>
    `;
    
    document.body.appendChild(alertDiv);
    
    // Remove alert after 5 seconds
    setTimeout(() => {
        alertDiv.remove();
    }, 5000);
}

// Show emergency alert on page load
setTimeout(showEmergencyAlert, 2000);

// Add CSS animation for emergency alert
const style = document.createElement('style');
style.textContent = `
    @keyframes slideIn {
        from {
            transform: translateX(100%);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }
`;
document.head.appendChild(style);