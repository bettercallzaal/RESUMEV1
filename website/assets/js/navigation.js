// ZABAL Navigation System - Section Management and Menu Control
class ZabalNavigation {
    constructor() {
        this.currentSection = null;
        this.isMenuOpen = true;
        this.navMenu = null;
        this.mainContent = null;
        this.backButton = null;
        
        this.init();
    }
    
    init() {
        console.log('🧭 Initializing ZABAL Navigation System');
        
        // Get DOM elements
        this.navMenu = document.getElementById('navMenu');
        this.mainContent = document.querySelector('.main-content');
        this.backButton = document.getElementById('backButton');
        
        if (!this.navMenu || !this.mainContent || !this.backButton) {
            console.error('Navigation elements not found');
            return;
        }
        
        this.setupEventListeners();
        this.setupKeyboardNavigation();
        this.updateNavigationState();
    }
    
    setupEventListeners() {
        // Navigation link handlers
        document.querySelectorAll('.nav-link').forEach(link => {
            link.addEventListener('click', (e) => {
                const href = link.getAttribute('href');
                
                // Allow external links and mailto to work normally
                if (href.startsWith('http') || href.startsWith('mailto:')) {
                    // Don't prevent default - let the browser handle it
                    return;
                }
                
                e.preventDefault();
                const targetId = href.substring(1); // Remove #
                this.showSection(targetId);
            });
        });
        
        // Back button handler
        this.backButton.addEventListener('click', () => {
            this.hideSection();
        });
        
        // Handle browser back/forward
        window.addEventListener('popstate', (e) => {
            if (e.state && e.state.section) {
                this.showSection(e.state.section, false); // Don't push to history
            } else {
                this.hideSection(false);
            }
        });
        
        // Handle hash changes
        window.addEventListener('hashchange', () => {
            const hash = window.location.hash.substring(1);
            if (hash && hash !== this.currentSection) {
                this.showSection(hash, false);
            }
        });
        
        // Handle initial hash on load
        window.addEventListener('load', () => {
            const hash = window.location.hash.substring(1);
            if (hash) {
                // Delay to ensure sections are loaded
                setTimeout(() => {
                    this.showSection(hash, false);
                }, 500);
            }
        });
    }
    
    setupKeyboardNavigation() {
        document.addEventListener('keydown', (e) => {
            // Escape key to go back
            if (e.key === 'Escape' && this.currentSection) {
                this.hideSection();
                return;
            }
            
            // Number keys for quick navigation (1-8)
            if (e.key >= '1' && e.key <= '8' && !e.ctrlKey && !e.altKey) {
                const navLinks = document.querySelectorAll('.nav-link');
                const index = parseInt(e.key) - 1;
                if (navLinks[index]) {
                    const targetId = navLinks[index].getAttribute('href').substring(1);
                    this.showSection(targetId);
                }
                return;
            }
            
            // Arrow key navigation when menu is open
            if (this.isMenuOpen && (e.key === 'ArrowUp' || e.key === 'ArrowDown')) {
                e.preventDefault();
                this.navigateMenuWithArrows(e.key === 'ArrowDown' ? 1 : -1);
            }
        });
    }
    
    navigateMenuWithArrows(direction) {
        const navLinks = Array.from(document.querySelectorAll('.nav-link'));
        const currentFocus = document.activeElement;
        const currentIndex = navLinks.indexOf(currentFocus);
        
        let nextIndex;
        if (currentIndex === -1) {
            nextIndex = direction > 0 ? 0 : navLinks.length - 1;
        } else {
            nextIndex = (currentIndex + direction + navLinks.length) % navLinks.length;
        }
        
        navLinks[nextIndex].focus();
    }
    
    showSection(sectionId, pushToHistory = true) {
        console.log(`📍 Navigating to section: ${sectionId}`);
        
        // Validate section exists
        const targetSection = document.getElementById(sectionId);
        if (!targetSection) {
            console.warn(`Section ${sectionId} not found`);
            return;
        }
        
        // Update current section
        this.currentSection = sectionId;
        this.isMenuOpen = false;
        
        // Hide navigation menu
        this.navMenu.classList.add('hidden');
        
        // Show main content area
        this.mainContent.classList.add('active');
        
        // Hide all sections first
        document.querySelectorAll('.content-section').forEach(section => {
            section.classList.remove('active');
        });
        
        // Show target section with delay for smooth transition
        setTimeout(() => {
            targetSection.classList.add('active');
            targetSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }, 300);
        
        // Update URL and history
        if (pushToHistory) {
            const newUrl = `${window.location.pathname}#${sectionId}`;
            window.history.pushState({ section: sectionId }, '', newUrl);
        }
        
        // Update page title
        this.updatePageTitle(sectionId);
        
        // Track navigation
        if (window.trackEvent) {
            window.trackEvent('navigation_section_view', {
                section: sectionId,
                timestamp: new Date().toISOString(),
                source: 'navigation_menu'
            });
        }
        
        // Trigger custom event for other modules
        window.dispatchEvent(new CustomEvent('zabal:section-change', {
            detail: {
                sectionId: sectionId,
                previousSection: this.currentSection
            }
        }));
    }
    
    hideSection(pushToHistory = true) {
        console.log('🔙 Returning to navigation menu');
        
        // Update state
        this.currentSection = null;
        this.isMenuOpen = true;
        
        // Show navigation menu
        this.navMenu.classList.remove('hidden');
        
        // Hide main content area
        this.mainContent.classList.remove('active');
        
        // Hide all sections
        document.querySelectorAll('.content-section').forEach(section => {
            section.classList.remove('active');
        });
        
        // Update URL and history
        if (pushToHistory) {
            const newUrl = window.location.pathname;
            window.history.pushState(null, '', newUrl);
        }
        
        // Reset page title
        this.updatePageTitle(null);
        
        // Focus first nav link for accessibility
        setTimeout(() => {
            const firstNavLink = document.querySelector('.nav-link');
            if (firstNavLink) {
                firstNavLink.focus();
            }
        }, 300);
        
        // Track navigation
        if (window.trackEvent) {
            window.trackEvent('navigation_menu_return', {
                timestamp: new Date().toISOString()
            });
        }
    }
    
    updatePageTitle(sectionId) {
        const baseTitleSuffix = ' | Zaal Panthaki - Creator Economy Architect';
        
        const sectionTitles = {
            'hero': 'Home',
            'streaming-hub': '🔴 Live Stream',
            'zabal-overview': 'ZABAL Ecosystem',
            'projects-gallery': 'Projects',
            'timeline': 'Timeline',
            'founder-identity': 'Founder Story',
            'work': 'Experience',
            'contracts': 'Smart Contracts',
            'community': 'Community',
            'contact': 'Collaborate'
        };
        
        if (sectionId && sectionTitles[sectionId]) {
            document.title = sectionTitles[sectionId] + baseTitleSuffix;
        } else {
            document.title = 'Zaal Panthaki - Creator Economy Architect | ZABAL Ecosystem';
        }
    }
    
    updateNavigationState() {
        // Add active states to navigation links based on current section
        document.querySelectorAll('.nav-link').forEach(link => {
            const targetId = link.getAttribute('href').substring(1);
            if (targetId === this.currentSection) {
                link.classList.add('active');
            } else {
                link.classList.remove('active');
            }
        });
    }
    
    // Public API methods
    getCurrentSection() {
        return this.currentSection;
    }
    
    isMenuVisible() {
        return this.isMenuOpen;
    }
    
    goToSection(sectionId) {
        this.showSection(sectionId);
    }
    
    goBack() {
        this.hideSection();
    }
    
    // Handle section loading completion
    onSectionsLoaded() {
        console.log('📄 Sections loaded, navigation ready');
        
        // Check for initial hash navigation
        const hash = window.location.hash.substring(1);
        if (hash) {
            setTimeout(() => {
                this.showSection(hash, false);
            }, 100);
        }
        
        // Set up intersection observer for section tracking
        this.setupSectionTracking();
    }
    
    setupSectionTracking() {
        const observerOptions = {
            threshold: 0.3,
            rootMargin: '-20% 0px -20% 0px'
        };
        
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting && this.currentSection) {
                    const sectionId = entry.target.id;
                    
                    // Update navigation active state
                    document.querySelectorAll('.nav-link').forEach(link => {
                        const targetId = link.getAttribute('href').substring(1);
                        link.classList.toggle('active', targetId === sectionId);
                    });
                    
                    // Track section visibility
                    if (window.trackEvent) {
                        window.trackEvent('section_in_view', {
                            section: sectionId,
                            timestamp: new Date().toISOString()
                        });
                    }
                }
            });
        }, observerOptions);
        
        // Observe all content sections
        document.querySelectorAll('.content-section').forEach(section => {
            observer.observe(section);
        });
    }
}

// Initialize navigation when DOM loads
document.addEventListener('DOMContentLoaded', () => {
    window.zabalNavigation = new ZabalNavigation();
    
    // Listen for sections loaded event
    window.addEventListener('zabal:sections-loaded', () => {
        window.zabalNavigation.onSectionsLoaded();
    });
});

// Make navigation methods globally available
window.showSection = function(sectionId) {
    if (window.zabalNavigation) {
        window.zabalNavigation.goToSection(sectionId);
    }
};

window.hideSection = function() {
    if (window.zabalNavigation) {
        window.zabalNavigation.goBack();
    }
};

// Export for module systems
if (typeof module !== 'undefined' && module.exports) {
    module.exports = ZabalNavigation;
}
