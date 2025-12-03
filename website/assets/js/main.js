// ZABAL Main JavaScript - Core Functionality
document.addEventListener('DOMContentLoaded', function() {
    console.log('🚀 ZABAL Website Initialized');
    
    // Initialize all modules
    initializeCore();
    initializeAnimations();
    initializePerformanceOptimizations();
    
    // Track page load
    trackEvent('page_loaded', {
        timestamp: new Date().toISOString(),
        user_agent: navigator.userAgent,
        viewport: `${window.innerWidth}x${window.innerHeight}`
    });
});

// Core initialization
function initializeCore() {
    // Set up global event listeners
    setupGlobalEventListeners();
    
    // Initialize intersection observer for animations
    setupIntersectionObserver();
    
    // Initialize smooth scrolling
    setupSmoothScrolling();
    
    // Initialize keyboard navigation
    setupKeyboardNavigation();
}

// Global event listeners
function setupGlobalEventListeners() {
    // Handle window resize
    let resizeTimeout;
    window.addEventListener('resize', function() {
        clearTimeout(resizeTimeout);
        resizeTimeout = setTimeout(handleResize, 250);
    });
    
    // Handle scroll events
    let scrollTimeout;
    window.addEventListener('scroll', function() {
        clearTimeout(scrollTimeout);
        scrollTimeout = setTimeout(handleScroll, 16); // ~60fps
    });
    
    // Handle visibility change
    document.addEventListener('visibilitychange', handleVisibilityChange);
}

// Intersection Observer for animations
function setupIntersectionObserver() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('in-view');
                
                // Track section views
                const sectionId = entry.target.id;
                if (sectionId) {
                    trackEvent('section_viewed', { section: sectionId });
                }
            }
        });
    }, observerOptions);
    
    // Observe all sections with animation classes
    document.querySelectorAll('.animate-on-scroll').forEach(el => {
        observer.observe(el);
    });
}

// Smooth scrolling for anchor links
function setupSmoothScrolling() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            const targetElement = document.querySelector(targetId);
            
            if (targetElement) {
                const offsetTop = targetElement.offsetTop - 80; // Account for fixed header
                
                window.scrollTo({
                    top: offsetTop,
                    behavior: 'smooth'
                });
                
                // Track navigation
                trackEvent('navigation_click', {
                    target: targetId,
                    source: 'smooth_scroll'
                });
            }
        });
    });
}

// Keyboard navigation
function setupKeyboardNavigation() {
    document.addEventListener('keydown', function(e) {
        // Escape key handling
        if (e.key === 'Escape') {
            // Close any open modals or menus
            closeAllModals();
        }
        
        // Tab navigation enhancement
        if (e.key === 'Tab') {
            document.body.classList.add('keyboard-navigation');
        }
    });
    
    // Remove keyboard navigation class on mouse use
    document.addEventListener('mousedown', function() {
        document.body.classList.remove('keyboard-navigation');
    });
}

// Handle window resize
function handleResize() {
    // Update viewport height for mobile
    const vh = window.innerHeight * 0.01;
    document.documentElement.style.setProperty('--vh', `${vh}px`);
    
    // Trigger resize event for other modules
    window.dispatchEvent(new CustomEvent('zabal:resize', {
        detail: {
            width: window.innerWidth,
            height: window.innerHeight
        }
    }));
}

// Handle scroll events
function handleScroll() {
    const scrollY = window.scrollY;
    const windowHeight = window.innerHeight;
    const documentHeight = document.documentElement.scrollHeight;
    
    // Calculate scroll progress
    const scrollProgress = scrollY / (documentHeight - windowHeight);
    
    // Update scroll progress indicator if it exists
    const progressIndicator = document.querySelector('.scroll-progress');
    if (progressIndicator) {
        progressIndicator.style.transform = `scaleX(${scrollProgress})`;
    }
    
    // Trigger scroll event for other modules
    window.dispatchEvent(new CustomEvent('zabal:scroll', {
        detail: {
            scrollY,
            scrollProgress,
            direction: scrollY > (window.lastScrollY || 0) ? 'down' : 'up'
        }
    }));
    
    window.lastScrollY = scrollY;
}

// Handle visibility change (tab switching)
function handleVisibilityChange() {
    if (document.hidden) {
        // Page is hidden
        trackEvent('page_hidden', { timestamp: new Date().toISOString() });
    } else {
        // Page is visible
        trackEvent('page_visible', { timestamp: new Date().toISOString() });
    }
}

// Close all modals/overlays
function closeAllModals() {
    document.querySelectorAll('.modal, .overlay, .dropdown').forEach(element => {
        element.classList.remove('active', 'open', 'visible');
    });
}

// Performance optimizations
function initializePerformanceOptimizations() {
    // Preload critical resources
    preloadCriticalResources();
    
    // Set up lazy loading for images
    setupLazyLoading();
    
    // Initialize service worker if available
    initializeServiceWorker();
}

// Preload critical resources
function preloadCriticalResources() {
    const criticalResources = [
        '/assets/css/variables.css',
        '/assets/css/base.css',
        '/assets/css/components.css'
    ];
    
    criticalResources.forEach(resource => {
        const link = document.createElement('link');
        link.rel = 'preload';
        link.as = 'style';
        link.href = resource;
        document.head.appendChild(link);
    });
}

// Lazy loading for images
function setupLazyLoading() {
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
}

// Service worker initialization
function initializeServiceWorker() {
    if ('serviceWorker' in navigator) {
        window.addEventListener('load', () => {
            navigator.serviceWorker.register('/sw.js')
                .then(registration => {
                    console.log('SW registered: ', registration);
                })
                .catch(registrationError => {
                    console.log('SW registration failed: ', registrationError);
                });
        });
    }
}

// Analytics and tracking
function trackEvent(eventName, eventData = {}) {
    // Console logging for development
    console.log(`📊 Event: ${eventName}`, eventData);
    
    // Google Analytics 4
    if (typeof gtag !== 'undefined') {
        gtag('event', eventName, eventData);
    }
    
    // Custom analytics endpoint
    if (window.ZABAL_ANALYTICS_ENDPOINT) {
        fetch(window.ZABAL_ANALYTICS_ENDPOINT, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({
                event: eventName,
                data: eventData,
                timestamp: new Date().toISOString(),
                url: window.location.href,
                referrer: document.referrer
            })
        }).catch(error => {
            console.warn('Analytics tracking failed:', error);
        });
    }
}

// Utility functions
const ZabalUtils = {
    // Debounce function
    debounce(func, wait) {
        let timeout;
        return function executedFunction(...args) {
            const later = () => {
                clearTimeout(timeout);
                func(...args);
            };
            clearTimeout(timeout);
            timeout = setTimeout(later, wait);
        };
    },
    
    // Throttle function
    throttle(func, limit) {
        let inThrottle;
        return function() {
            const args = arguments;
            const context = this;
            if (!inThrottle) {
                func.apply(context, args);
                inThrottle = true;
                setTimeout(() => inThrottle = false, limit);
            }
        };
    },
    
    // Format numbers
    formatNumber(num) {
        if (num >= 1000000) {
            return (num / 1000000).toFixed(1) + 'M';
        }
        if (num >= 1000) {
            return (num / 1000).toFixed(1) + 'K';
        }
        return num.toString();
    },
    
    // Copy to clipboard
    async copyToClipboard(text) {
        try {
            await navigator.clipboard.writeText(text);
            return true;
        } catch (err) {
            console.error('Failed to copy text: ', err);
            return false;
        }
    },
    
    // Generate unique ID
    generateId() {
        return Math.random().toString(36).substr(2, 9);
    }
};

// Make utilities globally available
window.ZabalUtils = ZabalUtils;
window.trackEvent = trackEvent;

// Initialize animations module when this loads
document.addEventListener('DOMContentLoaded', function() {
    if (window.ZabalAnimations) {
        window.ZabalAnimations.init();
    }
});
