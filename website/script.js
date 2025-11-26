// Smooth scrolling and animations for Zaal's consultant website
document.addEventListener('DOMContentLoaded', function() {
    
    // Intersection Observer for fade-in animations
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('fade-in');
            }
        });
    }, observerOptions);

    // Observe all sections and cards for animation
    const animatedElements = document.querySelectorAll('section, .service-card, .work-item, .contract-card, .network-category');
    animatedElements.forEach(el => observer.observe(el));

    // Copy contract addresses to clipboard
    const contractAddresses = document.querySelectorAll('.contract-address');
    contractAddresses.forEach(address => {
        address.style.cursor = 'pointer';
        address.title = 'Click to copy address';
        
        address.addEventListener('click', function() {
            navigator.clipboard.writeText(this.textContent).then(() => {
                // Show feedback
                const original = this.textContent;
                this.textContent = 'Copied!';
                this.style.background = '#d4edda';
                
                setTimeout(() => {
                    this.textContent = original;
                    this.style.background = '#f5f5f5';
                }, 1500);
            }).catch(err => {
                console.log('Could not copy text: ', err);
            });
        });
    });

    // Smooth scroll for internal links (if any are added)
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

    // Add loading states for external links
    const externalLinks = document.querySelectorAll('a[href^="http"]');
    externalLinks.forEach(link => {
        link.addEventListener('click', function() {
            // Add subtle loading indication
            this.style.opacity = '0.7';
            setTimeout(() => {
                this.style.opacity = '1';
            }, 200);
        });
    });

    // Enhanced hover effects for project links
    const projectLinks = document.querySelectorAll('.project-link');
    projectLinks.forEach(link => {
        link.addEventListener('mouseenter', function() {
            this.style.transform = 'translateX(5px)';
            this.style.transition = 'transform 0.2s ease';
        });
        
        link.addEventListener('mouseleave', function() {
            this.style.transform = 'translateX(0)';
        });
    });

    // Simple analytics tracking (privacy-friendly)
    function trackEvent(eventName, properties = {}) {
        // This would integrate with your analytics service
        console.log(`Event: ${eventName}`, properties);
    }

    // Track important interactions
    document.querySelectorAll('.project-link').forEach(link => {
        link.addEventListener('click', () => {
            trackEvent('project_link_clicked', { 
                project: link.textContent,
                url: link.href 
            });
        });
    });

    document.querySelectorAll('a[href^="mailto:"]').forEach(link => {
        link.addEventListener('click', () => {
            trackEvent('email_clicked');
        });
    });

    // Performance optimization: Lazy load images if any are added
    if ('IntersectionObserver' in window) {
        const imageObserver = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const img = entry.target;
                    img.src = img.dataset.src;
                    img.classList.remove('lazy');
                    imageObserver.unobserve(img);
                }
            });
        });

        document.querySelectorAll('img[data-src]').forEach(img => {
            imageObserver.observe(img);
        });
    }

    // Add keyboard navigation support
    document.addEventListener('keydown', function(e) {
        // ESC key to close any modals (if added later)
        if (e.key === 'Escape') {
            // Close modals or overlays
        }
        
        // Tab navigation enhancement
        if (e.key === 'Tab') {
            document.body.classList.add('keyboard-navigation');
        }
    });

    document.addEventListener('mousedown', function() {
        document.body.classList.remove('keyboard-navigation');
    });

    // Simple contact form handler (if form is added later)
    const contactForm = document.querySelector('#contact-form');
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Basic form validation
            const formData = new FormData(this);
            const data = Object.fromEntries(formData);
            
            // Here you would integrate with your form handling service
            console.log('Form submitted:', data);
            
            // Show success message
            const successMessage = document.createElement('div');
            successMessage.textContent = 'Thanks for reaching out! I\'ll get back to you soon.';
            successMessage.style.cssText = `
                background: #d4edda;
                color: #155724;
                padding: 1rem;
                border-radius: 4px;
                margin-top: 1rem;
            `;
            
            this.appendChild(successMessage);
            this.reset();
            
            setTimeout(() => {
                successMessage.remove();
            }, 5000);
        });
    }

    // Console message for developers
    console.log(`
    👋 Hey there, developer!
    
    Interested in how this site was built? 
    It's a clean, performant website using vanilla HTML, CSS, and JavaScript.
    
    Check out the source code and my other projects:
    🐙 GitHub: https://github.com/bettercallzaal
    💼 LinkedIn: https://linkedin.com/in/zaalp/
    📧 Email: zaalp99@gmail.com
    
    Always happy to chat about Web3, automation, or engineering!
    `);
});

// Service Worker for offline functionality (optional enhancement)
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
