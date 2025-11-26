// Minimal JavaScript for Zaal's resume website
document.addEventListener('DOMContentLoaded', function() {
    
    // Copy contract addresses to clipboard - terminally.online style
    function copyToClipboard(element) {
        const text = element.textContent;
        navigator.clipboard.writeText(text).then(() => {
            const original = element.textContent;
            element.textContent = 'Copied!';
            element.style.background = '#d4edda';
            
            setTimeout(() => {
                element.textContent = original;
                element.style.background = '#f5f5f5';
            }, 1500);
        }).catch(err => {
            console.log('Could not copy text: ', err);
        });
    }

    // Make contract addresses clickable
    const contractAddresses = document.querySelectorAll('.contract-address');
    contractAddresses.forEach(address => {
        address.title = 'Click to copy address';
    });

    // Timeline interactions - grandtimeline.org inspired
    const timelineItems = document.querySelectorAll('.timeline-item');
    timelineItems.forEach(item => {
        item.addEventListener('click', function() {
            // Add subtle click feedback
            this.style.transform = 'scale(1.02)';
            setTimeout(() => {
                this.style.transform = 'scale(1)';
            }, 150);
        });
    });

    // Smooth scroll for any internal links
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

    // Simple analytics tracking
    function trackEvent(eventName, properties = {}) {
        console.log(`Event: ${eventName}`, properties);
    }

    // Track project link clicks
    document.querySelectorAll('.project-link').forEach(link => {
        link.addEventListener('click', () => {
            trackEvent('project_link_clicked', { 
                project: link.textContent,
                url: link.href 
            });
        });
    });

    // Track email clicks
    document.querySelectorAll('a[href^="mailto:"]').forEach(link => {
        link.addEventListener('click', () => {
            trackEvent('email_clicked');
        });
    });

    // Console message for developers - kasra.codes style
    console.log(`
    👋 Hey there, developer!
    
    Interested in how this minimal site was built? 
    Inspired by terminally.online, kasra.codes, and grandtimeline.org
    
    Check out my work:
    🐙 GitHub: https://github.com/bettercallzaal
    💼 LinkedIn: https://linkedin.com/in/zaalp/
    📧 Email: zaalp99@gmail.com
    
    Always happy to chat about Web3, automation, or engineering!
    `);
});

// Make copyToClipboard globally available for onclick handlers
window.copyToClipboard = function(element) {
    const text = element.textContent;
    navigator.clipboard.writeText(text).then(() => {
        const original = element.textContent;
        element.textContent = 'Copied!';
        element.style.background = '#d4edda';
        
        setTimeout(() => {
            element.textContent = original;
            element.style.background = '#f5f5f5';
        }, 1500);
    }).catch(err => {
        console.log('Could not copy text: ', err);
    });
};
