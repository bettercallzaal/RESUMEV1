// arunphilips.com + grandtimeline.org inspired JavaScript
document.addEventListener('DOMContentLoaded', function() {
    
    const navMenu = document.getElementById('navMenu');
    const mainContent = document.getElementById('mainContent');
    const backButton = document.getElementById('backButton');
    
    // Navigation system - arunphilips.com style
    function showSection(sectionId) {
        // Hide nav menu
        navMenu.classList.add('hidden');
        
        // Show main content area
        mainContent.classList.add('active');
        
        // Hide all sections
        document.querySelectorAll('.content-section').forEach(section => {
            section.classList.remove('active');
        });
        
        // Show target section
        const targetSection = document.getElementById(sectionId);
        if (targetSection) {
            targetSection.classList.add('active');
        }
        
        // Track section view
        trackEvent('section_viewed', { section: sectionId });
    }
    
    function hideSection() {
        // Show nav menu
        navMenu.classList.remove('hidden');
        
        // Hide main content area
        mainContent.classList.remove('active');
        
        // Hide all sections
        document.querySelectorAll('.content-section').forEach(section => {
            section.classList.remove('active');
        });
    }
    
    // Navigation link handlers
    document.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const sectionId = this.getAttribute('href').substring(1);
            showSection(sectionId);
        });
    });
    
    // Back button handlers
    backButton.addEventListener('click', hideSection);
    
    document.querySelectorAll('.back-link').forEach(link => {
        link.addEventListener('click', hideSection);
    });
    
    // Timeline interactions - grandtimeline.org inspired
    window.showTimelineDetail = function(year) {
        const timelineDetails = {
            '2017': {
                title: '2017-2020: GDIT/Comtech',
                content: `
                    <h3>Senior Technical Intern - NextGen 911 Systems</h3>
                    <ul>
                        <li>NextGen 911 GPS integration and emergency response optimization</li>
                        <li>25% AWS firewall security improvement through systematic analysis</li>
                        <li>Identified major antivirus vulnerabilities in production systems</li>
                        <li>Cross-team collaboration with emergency services and government agencies</li>
                    </ul>
                `
            },
            '2018': {
                title: '2018-2022: RIT Electrical Engineering',
                content: `
                    <h3>Electrical Engineering Degree - Foundation Building</h3>
                    <ul>
                        <li>Comprehensive electrical engineering curriculum with automation focus</li>
                        <li>Hands-on experience with control systems and embedded programming</li>
                        <li>Project-based learning in robotics and industrial automation</li>
                        <li>Academic foundation for transition into Web3 and blockchain systems</li>
                    </ul>
                `
            },
            '2022': {
                title: '2022: PCC Structurals + ZAO Founded',
                content: `
                    <h3>Dual Launch: Industrial Career + Web3 Ecosystem</h3>
                    <ul>
                        <li>Started as Automation Engineer managing $2M capital projects</li>
                        <li>Led $1.5M robotics scanning project achieving 7× throughput increase</li>
                        <li>Founded The ZAO ecosystem with vision of democratizing technology</li>
                        <li>First smart contract deployments and community building experiments</li>
                    </ul>
                `
            },
            '2023': {
                title: '2023: WaveWarZ Co-founded',
                content: `
                    <h3>Onchain Music Battles - Production Web3 Platform</h3>
                    <ul>
                        <li>Co-founded with Hurricane, combining music and prediction markets</li>
                        <li>$50,000+ trading volume through Solana smart contracts</li>
                        <li>Real-time scoring, automated payouts, livestream infrastructure</li>
                        <li>Zero exploits across all contract deployments - security first approach</li>
                    </ul>
                `
            },
            '2024': {
                title: '2024: Jackson Laboratory',
                content: `
                    <h3>Mission-Critical Automation - 24/7 Research Facility</h3>
                    <ul>
                        <li>Building Automation Technician for world-class research facility</li>
                        <li>30% downtime reduction through systematic optimization</li>
                        <li>First responder for production incidents and crisis management</li>
                        <li>HVAC, fire systems, scientific equipment coordination</li>
                    </ul>
                `
            },
            '2025': {
                title: '2025: ZABAL Launch Preparation',
                content: `
                    <h3>ZAO → ZABAL Transition - Advanced Coordination Layer</h3>
                    <ul>
                        <li>2-month Nexus development sprint with advanced dashboard</li>
                        <li>Cross-platform integration and ZABAL preparation</li>
                        <li>Preparing for "Year of the ZABAL" campaign launch</li>
                        <li>Community-focused to economy-focused transition</li>
                    </ul>
                `
            },
            '2026': {
                title: '2026: Ready for Web3 Engineering',
                content: `
                    <h3>Full-time Web3 Transition - "Year of the ZABAL"</h3>
                    <ul>
                        <li>Seeking full-time Web3 engineering role starting January 2026</li>
                        <li>ZABAL Empire launch - on-chain coordination layer</li>
                        <li>Transition from community-focused to economy-focused systems</li>
                        <li>Ready to bring industrial reliability to Web3 at scale</li>
                    </ul>
                `
            }
        };
        
        const detail = timelineDetails[year];
        if (detail) {
            // Create modal or expand section with detailed content
            alert(`${detail.title}\n\nDetailed information available in the timeline section!`);
        }
    };
    
    // Copy contract addresses to clipboard
    window.copyToClipboard = function(element) {
        const text = element.textContent;
        navigator.clipboard.writeText(text).then(() => {
            const original = element.textContent;
            element.textContent = 'Copied!';
            element.style.background = '#d4edda';
            element.style.color = '#155724';
            
            setTimeout(() => {
                element.textContent = original;
                element.style.background = '#f8f9fa';
                element.style.color = '#333';
            }, 1500);
        }).catch(err => {
            console.log('Could not copy text: ', err);
            // Fallback for older browsers
            const textArea = document.createElement('textarea');
            textArea.value = text;
            document.body.appendChild(textArea);
            textArea.select();
            document.execCommand('copy');
            document.body.removeChild(textArea);
            
            const original = element.textContent;
            element.textContent = 'Copied!';
            setTimeout(() => {
                element.textContent = original;
            }, 1500);
        });
    };
    
    // Analytics tracking
    function trackEvent(eventName, properties = {}) {
        console.log(`Event: ${eventName}`, properties);
        // Here you would integrate with your analytics service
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
    
    // Track social link clicks
    document.querySelectorAll('.social-links a').forEach(link => {
        link.addEventListener('click', () => {
            trackEvent('social_link_clicked', { 
                platform: link.textContent,
                url: link.href 
            });
        });
    });
    
    // Keyboard navigation
    document.addEventListener('keydown', function(e) {
        // ESC key to go back
        if (e.key === 'Escape') {
            hideSection();
        }
    });
    
    // Console message for developers - arunphilips.com style
    console.log(`
    🚀 ZAAL PANTHAKI - Web3 Engineer & Community Builder
    
    Interested in how this site was built? 
    Inspired by arunphilips.com, terminally.online, kasra.codes, and grandtimeline.org
    
    This combines:
    ✅ arunphilips.com navigation system
    ✅ grandtimeline.org interactive timeline
    ✅ terminally.online minimal content
    ✅ kasra.codes personality
    
    Check out my work:
    🐙 GitHub: https://github.com/bettercallzaal
    💼 LinkedIn: https://linkedin.com/in/zaalp/
    📧 Email: zaalp99@gmail.com
    🌐 Portfolio: All systems live and available for demo
    
    Always happy to chat about Web3, automation, or engineering!
    `);
});
