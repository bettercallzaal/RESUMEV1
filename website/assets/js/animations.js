// ZABAL Animations Module - IntersectionObserver Reveals & Micro-interactions
// 
// FEATURES:
// - IntersectionObserver-based reveal animations (one-time, no double-trigger)
// - Card hover effects with 3D tilt (disabled on touch devices)
// - Button ripple effects
// - Hero entrance animations
// - Reduced motion support
//
const ZabalAnimations = {
    // Configuration
    config: {
        revealThreshold: 0.1,
        revealRootMargin: '0px 0px -50px 0px',
        staggerDelay: 100,
        reducedMotion: false,
        isTouchDevice: false,
        initialized: false,
        observedElements: new WeakSet() // Track observed elements to prevent double-observation
    },
    
    // Initialize all animations
    init() {
        // Prevent double initialization
        if (this.config.initialized) {
            console.log('✨ ZABAL Animations already initialized, skipping');
            return;
        }
        
        console.log('✨ Initializing ZABAL Animations');
        
        // Check for reduced motion preference
        this.config.reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        
        // Check for touch device
        this.config.isTouchDevice = ('ontouchstart' in window) || 
            (navigator.maxTouchPoints > 0) || 
            window.matchMedia('(hover: none)').matches;
        
        if (this.config.isTouchDevice) {
            console.log('📱 Touch device detected - disabling 3D tilt effects');
        }
        
        if (this.config.reducedMotion) {
            console.log('⚡ Reduced motion detected - using minimal animations');
            this.applyReducedMotionStyles();
            this.config.initialized = true;
            return;
        }
        
        // Initialize all animation systems
        this.initRevealAnimations();
        this.initHeroAnimations();
        this.initCardHoverEffects();
        this.initButtonEffects();
        this.initTimelineAnimations();
        this.initStreamingIndicators();
        this.initParallaxEffects();
        
        // Listen for section changes
        window.addEventListener('zabal:section-change', () => {
            this.refreshAnimations();
        });
        
        this.config.initialized = true;
    },
    
    // Apply styles for reduced motion users
    applyReducedMotionStyles() {
        document.documentElement.style.setProperty('--transition-fast', '0s');
        document.documentElement.style.setProperty('--transition-base', '0s');
        document.documentElement.style.setProperty('--transition-slow', '0s');
        
        // Make all animated elements visible immediately
        document.querySelectorAll('.animate-on-scroll, .reveal-element').forEach(el => {
            el.classList.add('in-view', 'revealed');
            el.style.opacity = '1';
            el.style.transform = 'none';
        });
    },
    
    // IntersectionObserver Reveal Animations
    initRevealAnimations() {
        const revealElements = document.querySelectorAll(
            '.animate-on-scroll, .reveal-element, .card, .benefit-card, ' +
            '.project-card, .evolution-step, .journey-step, .foundation-card, ' +
            '.pillar-item, .schedule-item, .platform-link, .highlight-item'
        );
        
        if (revealElements.length === 0) return;
        
        const observer = new IntersectionObserver((entries) => {
            entries.forEach((entry, index) => {
                if (entry.isIntersecting) {
                    // Stagger the reveal for multiple elements
                    const delay = index * this.config.staggerDelay;
                    
                    setTimeout(() => {
                        entry.target.classList.add('revealed', 'in-view');
                    }, Math.min(delay, 500)); // Cap delay at 500ms
                    
                    // Unobserve after reveal (one-time animation)
                    observer.unobserve(entry.target);
                }
            });
        }, {
            threshold: this.config.revealThreshold,
            rootMargin: this.config.revealRootMargin
        });
        
        revealElements.forEach(el => {
            // Skip if already observed or revealed
            if (this.config.observedElements.has(el) || el.classList.contains('revealed')) {
                return;
            }
            
            // Add initial hidden state
            el.classList.add('reveal-hidden');
            
            // Track this element
            this.config.observedElements.add(el);
            
            observer.observe(el);
        });
        
        console.log(`📍 Observing ${revealElements.length} elements for reveal animations`);
    },
    
    // Hero Section Animations
    initHeroAnimations() {
        const hero = document.querySelector('.zabal-hero');
        if (!hero) return;
        
        // Animate hero elements on load
        const heroElements = [
            { selector: '.hero-name', delay: 0 },
            { selector: '.hero-title', delay: 150 },
            { selector: '.hero-subtitle', delay: 300 },
            { selector: '.hero-metrics', delay: 450 },
            { selector: '.hero-actions', delay: 600 },
            { selector: '.hero-chains', delay: 750 },
            { selector: '.hero-scroll-indicator', delay: 1000 }
        ];
        
        heroElements.forEach(({ selector, delay }) => {
            const element = hero.querySelector(selector);
            if (element) {
                element.style.opacity = '0';
                element.style.transform = 'translateY(30px)';
                
                setTimeout(() => {
                    element.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
                    element.style.opacity = '1';
                    element.style.transform = 'translateY(0)';
                }, delay);
            }
        });
        
        // Animate hero background gradient
        this.initHeroGradientAnimation(hero);
    },
    
    // Subtle gradient motion in hero background
    initHeroGradientAnimation(hero) {
        const particles = hero.querySelector('.hero-particles');
        if (!particles) return;
        
        let angle = 0;
        const animateGradient = () => {
            angle = (angle + 0.5) % 360;
            
            const x1 = 20 + Math.sin(angle * Math.PI / 180) * 10;
            const y1 = 80 + Math.cos(angle * Math.PI / 180) * 10;
            const x2 = 80 + Math.cos(angle * Math.PI / 180) * 10;
            const y2 = 20 + Math.sin(angle * Math.PI / 180) * 10;
            
            particles.style.backgroundImage = `
                radial-gradient(circle at ${x1}% ${y1}%, rgba(16, 185, 129, 0.1) 0%, transparent 50%),
                radial-gradient(circle at ${x2}% ${y2}%, rgba(79, 156, 249, 0.1) 0%, transparent 50%),
                radial-gradient(circle at 40% 40%, rgba(224, 221, 170, 0.05) 0%, transparent 50%)
            `;
            
            requestAnimationFrame(animateGradient);
        };
        
        // Start animation only if not reduced motion
        if (!this.config.reducedMotion) {
            animateGradient();
        }
    },
    
    // Card Hover Effects
    initCardHoverEffects() {
        // Skip 3D tilt on touch devices
        if (this.config.isTouchDevice) {
            console.log('📱 Skipping 3D card effects on touch device');
            return;
        }
        
        const cards = document.querySelectorAll('.card, .project-card, .benefit-card, .foundation-card');
        
        cards.forEach(card => {
            // Skip if already has event listeners
            if (card.dataset.hoverInit) return;
            card.dataset.hoverInit = 'true';
            
            // Mouse move effect for subtle 3D tilt
            card.addEventListener('mousemove', (e) => {
                if (this.config.reducedMotion) return;
                
                const rect = card.getBoundingClientRect();
                const x = e.clientX - rect.left;
                const y = e.clientY - rect.top;
                
                const centerX = rect.width / 2;
                const centerY = rect.height / 2;
                
                const rotateX = (y - centerY) / 25; // Reduced intensity
                const rotateY = (centerX - x) / 25;
                
                card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-3px)`;
            });
            
            // Reset on mouse leave
            card.addEventListener('mouseleave', () => {
                card.style.transform = '';
            });
            
            // Add glow effect on hover
            card.addEventListener('mouseenter', () => {
                card.style.boxShadow = '0 15px 35px rgba(16, 185, 129, 0.12)';
            });
            
            card.addEventListener('mouseleave', () => {
                card.style.boxShadow = '';
            });
        });
    },
    
    // Button Effects
    initButtonEffects() {
        const buttons = document.querySelectorAll('.btn, .btn-primary, .btn-secondary, .btn-ghost');
        
        buttons.forEach(btn => {
            // Skip if already has event listeners
            if (btn.dataset.btnInit) return;
            btn.dataset.btnInit = 'true';
            
            // Ripple effect on click
            btn.addEventListener('click', (e) => {
                if (this.config.reducedMotion) return;
                
                const ripple = document.createElement('span');
                ripple.classList.add('btn-ripple');
                
                const rect = btn.getBoundingClientRect();
                const size = Math.max(rect.width, rect.height);
                const x = e.clientX - rect.left - size / 2;
                const y = e.clientY - rect.top - size / 2;
                
                ripple.style.cssText = `
                    position: absolute;
                    width: ${size}px;
                    height: ${size}px;
                    left: ${x}px;
                    top: ${y}px;
                    background: rgba(255, 255, 255, 0.3);
                    border-radius: 50%;
                    transform: scale(0);
                    animation: ripple-effect 0.6s ease-out;
                    pointer-events: none;
                `;
                
                btn.style.position = 'relative';
                btn.style.overflow = 'hidden';
                btn.appendChild(ripple);
                
                setTimeout(() => ripple.remove(), 600);
            });
            
            // Magnetic hover effect (skip on touch devices)
            if (!this.config.isTouchDevice) {
                btn.addEventListener('mousemove', (e) => {
                    if (this.config.reducedMotion) return;
                    
                    const rect = btn.getBoundingClientRect();
                    const x = e.clientX - rect.left - rect.width / 2;
                    const y = e.clientY - rect.top - rect.height / 2;
                    
                    btn.style.transform = `translate(${x * 0.08}px, ${y * 0.08}px)`;
                });
                
                btn.addEventListener('mouseleave', () => {
                    btn.style.transform = '';
                });
            }
        });
    },
    
    // Timeline Animations
    initTimelineAnimations() {
        const timelineSteps = document.querySelectorAll('.evolution-step, .journey-step');
        
        timelineSteps.forEach((step, index) => {
            step.addEventListener('mouseenter', () => {
                if (this.config.reducedMotion) return;
                
                const icon = step.querySelector('.step-icon, .location-icon');
                if (icon) {
                    icon.style.transform = 'scale(1.2) rotate(10deg)';
                    icon.style.transition = 'transform 0.3s ease';
                }
                
                // Highlight connector
                const connector = step.querySelector('.step-connector');
                if (connector) {
                    connector.style.background = 'var(--zabal-primary)';
                }
            });
            
            step.addEventListener('mouseleave', () => {
                const icon = step.querySelector('.step-icon, .location-icon');
                if (icon) {
                    icon.style.transform = '';
                }
                
                const connector = step.querySelector('.step-connector');
                if (connector) {
                    connector.style.background = '';
                }
            });
        });
    },
    
    // Streaming Live Indicator
    initStreamingIndicators() {
        // Enhanced pulsing for live indicators
        const liveIndicators = document.querySelectorAll('.live-indicator, .badge-live, .status-dot.pulsing');
        
        liveIndicators.forEach(indicator => {
            // Add enhanced pulse animation
            indicator.classList.add('enhanced-pulse');
        });
        
        // Animate viewer count changes
        this.initViewerCountAnimation();
    },
    
    // Viewer count number animation
    initViewerCountAnimation() {
        const viewerNumber = document.querySelector('.viewer-number');
        if (!viewerNumber) return;
        
        // Create observer for viewer count changes
        const observer = new MutationObserver((mutations) => {
            mutations.forEach(mutation => {
                if (mutation.type === 'characterData' || mutation.type === 'childList') {
                    this.animateNumber(viewerNumber);
                }
            });
        });
        
        observer.observe(viewerNumber, { 
            characterData: true, 
            childList: true, 
            subtree: true 
        });
    },
    
    // Animate number changes
    animateNumber(element) {
        if (this.config.reducedMotion) return;
        
        element.style.transform = 'scale(1.2)';
        element.style.color = 'var(--zabal-primary)';
        
        setTimeout(() => {
            element.style.transform = '';
            element.style.color = '';
        }, 300);
    },
    
    // Parallax Effects (subtle)
    initParallaxEffects() {
        if (this.config.reducedMotion) return;
        
        const parallaxElements = document.querySelectorAll('.hero-background, .hero-particles');
        
        window.addEventListener('scroll', () => {
            const scrollY = window.scrollY;
            
            parallaxElements.forEach(el => {
                const speed = 0.3;
                el.style.transform = `translateY(${scrollY * speed}px)`;
            });
        }, { passive: true });
    },
    
    // Refresh animations (called after section changes)
    refreshAnimations() {
        console.log('🔄 Refreshing animations for new content');
        
        // Re-initialize reveal animations for newly loaded content
        setTimeout(() => {
            this.initRevealAnimations();
            // Also re-init card and button effects for dynamically loaded content
            if (!this.config.isTouchDevice) {
                this.initCardHoverEffects();
            }
            this.initButtonEffects();
            this.initTimelineAnimations();
        }, 150);
    },
    
    // Utility: Add CSS for animations
    injectAnimationStyles() {
        if (document.getElementById('zabal-animation-styles')) return;
        
        const styles = document.createElement('style');
        styles.id = 'zabal-animation-styles';
        styles.textContent = `
            /* Reveal Animation States */
            .reveal-hidden {
                opacity: 0;
                transform: translateY(30px);
            }
            
            .revealed {
                opacity: 1;
                transform: translateY(0);
                transition: opacity 0.6s ease, transform 0.6s ease;
            }
            
            /* Staggered reveal for grids */
            .benefits-grid .revealed:nth-child(1) { transition-delay: 0ms; }
            .benefits-grid .revealed:nth-child(2) { transition-delay: 100ms; }
            .benefits-grid .revealed:nth-child(3) { transition-delay: 200ms; }
            .benefits-grid .revealed:nth-child(4) { transition-delay: 300ms; }
            
            .projects-grid .revealed:nth-child(1) { transition-delay: 0ms; }
            .projects-grid .revealed:nth-child(2) { transition-delay: 100ms; }
            .projects-grid .revealed:nth-child(3) { transition-delay: 200ms; }
            .projects-grid .revealed:nth-child(4) { transition-delay: 300ms; }
            .projects-grid .revealed:nth-child(5) { transition-delay: 400ms; }
            .projects-grid .revealed:nth-child(6) { transition-delay: 500ms; }
            
            /* Button Ripple Effect */
            @keyframes ripple-effect {
                to {
                    transform: scale(4);
                    opacity: 0;
                }
            }
            
            /* Enhanced Pulse for Live Indicators */
            .enhanced-pulse {
                animation: enhanced-pulse 2s ease-in-out infinite;
            }
            
            @keyframes enhanced-pulse {
                0%, 100% {
                    opacity: 1;
                    transform: scale(1);
                    box-shadow: 0 0 0 0 rgba(239, 68, 68, 0.4);
                }
                50% {
                    opacity: 0.8;
                    transform: scale(1.05);
                    box-shadow: 0 0 0 10px rgba(239, 68, 68, 0);
                }
            }
            
            /* Card Hover Transitions */
            .card, .project-card, .benefit-card, .foundation-card {
                transition: transform 0.3s ease, box-shadow 0.3s ease, background 0.3s ease;
            }
            
            /* Navigation Link Hover */
            .nav-link {
                position: relative;
                overflow: hidden;
            }
            
            .nav-link::after {
                content: '';
                position: absolute;
                bottom: 0;
                left: 0;
                width: 0;
                height: 2px;
                background: var(--zabal-primary);
                transition: width 0.3s ease;
            }
            
            .nav-link:hover::after {
                width: 100%;
            }
            
            /* Metric Number Animation */
            .metric-number {
                transition: transform 0.3s ease, color 0.3s ease;
            }
            
            /* Icon Bounce on Hover */
            .step-icon, .location-icon, .benefit-icon, .project-icon {
                transition: transform 0.3s ease;
            }
            
            /* Scroll Indicator Bounce */
            .hero-scroll-indicator {
                animation: scroll-bounce 2s ease-in-out infinite;
            }
            
            @keyframes scroll-bounce {
                0%, 20%, 50%, 80%, 100% {
                    transform: translateY(0) translateX(-50%);
                }
                40% {
                    transform: translateY(-15px) translateX(-50%);
                }
                60% {
                    transform: translateY(-7px) translateX(-50%);
                }
            }
            
            /* Reduced Motion Override */
            @media (prefers-reduced-motion: reduce) {
                *, *::before, *::after {
                    animation-duration: 0.01ms !important;
                    animation-iteration-count: 1 !important;
                    transition-duration: 0.01ms !important;
                }
                
                .reveal-hidden {
                    opacity: 1;
                    transform: none;
                }
            }
        `;
        
        document.head.appendChild(styles);
    }
};

// Initialize when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
    // Inject animation styles first
    ZabalAnimations.injectAnimationStyles();
    
    // Initialize animations
    ZabalAnimations.init();
});

// Re-initialize animations when CMS content is loaded
document.addEventListener('contentLoaded', () => {
    console.log('📦 CMS content loaded - refreshing animations');
    // Use refresh which handles all re-initialization properly
    ZabalAnimations.refreshAnimations();
    // Hero animations need special handling for entrance effects
    ZabalAnimations.initHeroAnimations();
});

// Make available globally
window.ZabalAnimations = ZabalAnimations;

// Export for module systems
if (typeof module !== 'undefined' && module.exports) {
    module.exports = ZabalAnimations;
}
