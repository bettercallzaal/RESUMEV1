// ZABAL Utilities Module - Helper Functions and Performance Tools
const ZabalUtils = {
    // Debounce function - limit function calls
    debounce(func, wait, immediate = false) {
        let timeout;
        return function executedFunction(...args) {
            const context = this;
            const later = () => {
                timeout = null;
                if (!immediate) func.apply(context, args);
            };
            const callNow = immediate && !timeout;
            clearTimeout(timeout);
            timeout = setTimeout(later, wait);
            if (callNow) func.apply(context, args);
        };
    },
    
    // Throttle function - ensure function runs at most once per interval
    throttle(func, limit) {
        let inThrottle;
        return function(...args) {
            const context = this;
            if (!inThrottle) {
                func.apply(context, args);
                inThrottle = true;
                setTimeout(() => inThrottle = false, limit);
            }
        };
    },
    
    // Format numbers with K/M suffixes
    formatNumber(num) {
        if (num === null || num === undefined) return '0';
        if (num >= 1000000) {
            return (num / 1000000).toFixed(1).replace(/\.0$/, '') + 'M';
        }
        if (num >= 1000) {
            return (num / 1000).toFixed(1).replace(/\.0$/, '') + 'K';
        }
        return num.toString();
    },
    
    // Format currency
    formatCurrency(amount, currency = 'USD') {
        return new Intl.NumberFormat('en-US', {
            style: 'currency',
            currency: currency,
            minimumFractionDigits: 0,
            maximumFractionDigits: 0
        }).format(amount);
    },
    
    // Format date relative to now
    formatRelativeTime(date) {
        const now = new Date();
        const diff = now - new Date(date);
        const seconds = Math.floor(diff / 1000);
        const minutes = Math.floor(seconds / 60);
        const hours = Math.floor(minutes / 60);
        const days = Math.floor(hours / 24);
        const weeks = Math.floor(days / 7);
        const months = Math.floor(days / 30);
        
        if (months > 0) return `${months} month${months > 1 ? 's' : ''} ago`;
        if (weeks > 0) return `${weeks} week${weeks > 1 ? 's' : ''} ago`;
        if (days > 0) return `${days} day${days > 1 ? 's' : ''} ago`;
        if (hours > 0) return `${hours} hour${hours > 1 ? 's' : ''} ago`;
        if (minutes > 0) return `${minutes} minute${minutes > 1 ? 's' : ''} ago`;
        return 'Just now';
    },
    
    // Copy text to clipboard
    async copyToClipboard(text) {
        try {
            await navigator.clipboard.writeText(text);
            return true;
        } catch (err) {
            // Fallback for older browsers
            const textArea = document.createElement('textarea');
            textArea.value = text;
            textArea.style.position = 'fixed';
            textArea.style.left = '-9999px';
            document.body.appendChild(textArea);
            textArea.select();
            try {
                document.execCommand('copy');
                document.body.removeChild(textArea);
                return true;
            } catch (e) {
                document.body.removeChild(textArea);
                return false;
            }
        }
    },
    
    // Generate unique ID
    generateId(prefix = 'zabal') {
        return `${prefix}_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
    },
    
    // Check if element is in viewport
    isInViewport(element, threshold = 0) {
        const rect = element.getBoundingClientRect();
        return (
            rect.top >= -threshold &&
            rect.left >= -threshold &&
            rect.bottom <= (window.innerHeight || document.documentElement.clientHeight) + threshold &&
            rect.right <= (window.innerWidth || document.documentElement.clientWidth) + threshold
        );
    },
    
    // Smooth scroll to element
    scrollToElement(selector, offset = 80) {
        const element = typeof selector === 'string' 
            ? document.querySelector(selector) 
            : selector;
            
        if (element) {
            const top = element.getBoundingClientRect().top + window.scrollY - offset;
            window.scrollTo({
                top: top,
                behavior: 'smooth'
            });
        }
    },
    
    // Get CSS variable value
    getCSSVariable(name) {
        return getComputedStyle(document.documentElement).getPropertyValue(name).trim();
    },
    
    // Set CSS variable
    setCSSVariable(name, value) {
        document.documentElement.style.setProperty(name, value);
    },
    
    // Check device type
    getDeviceType() {
        const width = window.innerWidth;
        if (width < 600) return 'mobile';
        if (width < 1024) return 'tablet';
        if (width < 1440) return 'desktop';
        return 'large-desktop';
    },
    
    // Check if touch device
    isTouchDevice() {
        return (
            'ontouchstart' in window ||
            navigator.maxTouchPoints > 0 ||
            navigator.msMaxTouchPoints > 0
        );
    },
    
    // Check if reduced motion preferred
    prefersReducedMotion() {
        return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    },
    
    // Check if dark mode preferred
    prefersDarkMode() {
        return window.matchMedia('(prefers-color-scheme: dark)').matches;
    },
    
    // Local storage helpers with error handling
    storage: {
        get(key, defaultValue = null) {
            try {
                const item = localStorage.getItem(key);
                return item ? JSON.parse(item) : defaultValue;
            } catch (e) {
                console.warn('LocalStorage get error:', e);
                return defaultValue;
            }
        },
        
        set(key, value) {
            try {
                localStorage.setItem(key, JSON.stringify(value));
                return true;
            } catch (e) {
                console.warn('LocalStorage set error:', e);
                return false;
            }
        },
        
        remove(key) {
            try {
                localStorage.removeItem(key);
                return true;
            } catch (e) {
                console.warn('LocalStorage remove error:', e);
                return false;
            }
        }
    },
    
    // URL helpers
    url: {
        getParams() {
            return Object.fromEntries(new URLSearchParams(window.location.search));
        },
        
        getParam(name) {
            return new URLSearchParams(window.location.search).get(name);
        },
        
        setParam(name, value) {
            const url = new URL(window.location);
            url.searchParams.set(name, value);
            window.history.pushState({}, '', url);
        },
        
        removeParam(name) {
            const url = new URL(window.location);
            url.searchParams.delete(name);
            window.history.pushState({}, '', url);
        }
    },
    
    // Performance measurement
    performance: {
        marks: {},
        
        start(name) {
            this.marks[name] = performance.now();
        },
        
        end(name) {
            if (this.marks[name]) {
                const duration = performance.now() - this.marks[name];
                console.log(`⏱️ ${name}: ${duration.toFixed(2)}ms`);
                delete this.marks[name];
                return duration;
            }
            return null;
        },
        
        measure(name, fn) {
            const start = performance.now();
            const result = fn();
            const duration = performance.now() - start;
            console.log(`⏱️ ${name}: ${duration.toFixed(2)}ms`);
            return result;
        }
    },
    
    // DOM helpers
    dom: {
        // Create element with attributes
        create(tag, attributes = {}, children = []) {
            const element = document.createElement(tag);
            
            Object.entries(attributes).forEach(([key, value]) => {
                if (key === 'class') {
                    element.className = value;
                } else if (key === 'style' && typeof value === 'object') {
                    Object.assign(element.style, value);
                } else if (key.startsWith('data-')) {
                    element.dataset[key.replace('data-', '')] = value;
                } else if (key.startsWith('on') && typeof value === 'function') {
                    element.addEventListener(key.substring(2).toLowerCase(), value);
                } else {
                    element.setAttribute(key, value);
                }
            });
            
            children.forEach(child => {
                if (typeof child === 'string') {
                    element.appendChild(document.createTextNode(child));
                } else if (child instanceof Node) {
                    element.appendChild(child);
                }
            });
            
            return element;
        },
        
        // Remove element safely
        remove(element) {
            if (element && element.parentNode) {
                element.parentNode.removeChild(element);
            }
        },
        
        // Add multiple event listeners
        addEvents(element, events) {
            Object.entries(events).forEach(([event, handler]) => {
                element.addEventListener(event, handler);
            });
        },
        
        // Remove multiple event listeners
        removeEvents(element, events) {
            Object.entries(events).forEach(([event, handler]) => {
                element.removeEventListener(event, handler);
            });
        }
    },
    
    // Animation frame helpers
    raf: {
        callbacks: new Map(),
        running: false,
        
        add(id, callback) {
            this.callbacks.set(id, callback);
            if (!this.running) {
                this.running = true;
                this.loop();
            }
        },
        
        remove(id) {
            this.callbacks.delete(id);
            if (this.callbacks.size === 0) {
                this.running = false;
            }
        },
        
        loop() {
            if (!this.running) return;
            
            this.callbacks.forEach(callback => callback());
            requestAnimationFrame(() => this.loop());
        }
    }
};

// Make available globally
window.ZabalUtils = ZabalUtils;

// Export for module systems
if (typeof module !== 'undefined' && module.exports) {
    module.exports = ZabalUtils;
}
