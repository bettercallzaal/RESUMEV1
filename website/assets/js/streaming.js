// ZABAL Streaming Integration - Live Status and Embed Management
class ZabalStreamingHub {
    constructor() {
        this.isLive = false;
        this.streamData = null;
        this.checkInterval = null;
        this.twitchChannel = 'bettercallzaal';
        this.viewerCount = 0;
        this.lastCheckTime = null;
        
        // Bind methods
        this.checkLiveStatus = this.checkLiveStatus.bind(this);
        this.setStreamReminder = this.setStreamReminder.bind(this);
        this.toggleFullscreen = this.toggleFullscreen.bind(this);
        
        this.init();
    }
    
    async init() {
        console.log('🔴 Initializing ZABAL Streaming Hub');
        
        this.setupEventListeners();
        await this.checkLiveStatus();
        this.startStatusChecking();
        
        // Listen for custom events
        window.addEventListener('zabal:visibility', this.handleVisibilityChange.bind(this));
    }
    
    setupEventListeners() {
        // Reminder buttons
        document.querySelectorAll('.reminder-btn, .notify-btn').forEach(btn => {
            btn.addEventListener('click', this.setStreamReminder);
        });
        
        // Platform links tracking
        document.querySelectorAll('.platform-link').forEach(link => {
            link.addEventListener('click', (e) => {
                this.trackPlatformClick(e.target.closest('.platform-link'));
            });
        });
        
        // Fullscreen button
        const fullscreenBtn = document.querySelector('.quality-btn');
        if (fullscreenBtn) {
            fullscreenBtn.addEventListener('click', this.toggleFullscreen);
        }
        
        // Chat toggle
        const chatToggle = document.querySelector('.chat-toggle');
        if (chatToggle) {
            chatToggle.addEventListener('click', this.toggleChat.bind(this));
        }
    }
    
    async checkLiveStatus() {
        try {
            console.log('🔍 Checking stream status...');
            
            // In production, this would call the Twitch API
            // For now, we'll simulate the check based on time and random factors
            const mockResponse = await this.simulateTwitchAPI();
            
            if (mockResponse.isLive !== this.isLive) {
                this.isLive = mockResponse.isLive;
                this.streamData = mockResponse.data;
                this.updateStreamInterface();
                
                // Track status change
                window.trackEvent('stream_status_change', {
                    isLive: this.isLive,
                    timestamp: new Date().toISOString()
                });
            }
            
            if (this.isLive && mockResponse.data) {
                this.viewerCount = mockResponse.data.viewer_count;
                this.updateViewerCount();
            }
            
            this.lastCheckTime = new Date();
            
        } catch (error) {
            console.error('Stream status check failed:', error);
            this.handleOfflineState();
        }
    }
    
    async simulateTwitchAPI() {
        // Simulate API delay
        await new Promise(resolve => setTimeout(resolve, 500));
        
        const now = new Date();
        const hour = now.getHours();
        const dayOfWeek = now.getDay(); // 0 = Sunday, 3 = Wednesday, 5 = Friday
        
        // Simulate being live during scheduled times
        let isLive = false;
        
        // Wednesday 8 PM - 10 PM EST (20:00 - 22:00)
        if (dayOfWeek === 3 && hour >= 20 && hour <= 22) {
            isLive = Math.random() > 0.2; // 80% chance of being live
        }
        // Friday 7 PM - 9 PM EST (19:00 - 21:00)
        else if (dayOfWeek === 5 && hour >= 19 && hour <= 21) {
            isLive = Math.random() > 0.3; // 70% chance of being live
        }
        // Sunday 6 PM - 8 PM EST (18:00 - 20:00)
        else if (dayOfWeek === 0 && hour >= 18 && hour <= 20) {
            isLive = Math.random() > 0.4; // 60% chance of being live
        }
        // Random chance during other times (for demo purposes)
        else {
            isLive = Math.random() > 0.9; // 10% chance of being live
        }
        
        return {
            isLive: isLive,
            data: isLive ? {
                viewer_count: Math.floor(Math.random() * 500) + 50,
                title: this.getStreamTitle(dayOfWeek, hour),
                game_name: "Software and Game Development",
                started_at: new Date(now.getTime() - (Math.random() * 3 * 60 * 60 * 1000)).toISOString(), // Started 0-3 hours ago
                thumbnail_url: `https://static-cdn.jtvnw.net/previews-ttv/live_user_${this.twitchChannel}-640x360.jpg`
            } : null
        };
    }
    
    getStreamTitle(dayOfWeek, hour) {
        const titles = [
            "Building ZABAL Community Tools",
            "Multi-chain Governance Deep Dive",
            "Creator Economy Architecture Session",
            "ZABAL Development Live",
            "Web3 Creator Tools Workshop",
            "Fractal Democracy in Action",
            "On-chain Creator Monetization",
            "Community-Driven Development"
        ];
        
        // Return contextual title based on day/time
        if (dayOfWeek === 3) return "Multi-chain Governance Deep Dive";
        if (dayOfWeek === 5) return "ZABAL Development Session";
        if (dayOfWeek === 0) return "Creator Economy AMA";
        
        return titles[Math.floor(Math.random() * titles.length)];
    }
    
    updateStreamInterface() {
        console.log(`🔄 Updating stream interface - Live: ${this.isLive}`);
        
        // Update all status indicators
        this.updateStatusIndicators();
        
        // Update embed container
        this.updateEmbedContainer();
        
        // Update platform status
        this.updatePlatformStatus();
        
        // Update hero live status if it exists
        this.updateHeroLiveStatus();
    }
    
    updateStatusIndicators() {
        const statusElements = document.querySelectorAll('#mainLiveStatus #streamStatus, #heroLiveStatus');
        
        statusElements.forEach(element => {
            if (this.isLive && this.streamData) {
                element.className = 'status-indicator live';
                const statusText = element.querySelector('.status-text');
                const statusTopic = element.querySelector('.status-topic');
                
                if (statusText) statusText.textContent = 'LIVE NOW';
                if (statusTopic) statusTopic.textContent = this.streamData.title;
            } else {
                element.className = 'status-indicator offline';
                const statusText = element.querySelector('.status-text');
                const statusTopic = element.querySelector('.status-topic');
                
                if (statusText) statusText.textContent = 'Next stream: Wed 8PM EST';
                if (statusTopic) statusTopic.textContent = 'Multi-chain Governance Deep Dive';
            }
        });
    }
    
    updateEmbedContainer() {
        const placeholder = document.getElementById('streamPlaceholder');
        const liveEmbed = document.getElementById('liveEmbed');
        const chatSection = document.getElementById('streamChat');
        
        if (this.isLive) {
            this.loadLiveEmbed();
            if (placeholder) placeholder.style.display = 'none';
            if (liveEmbed) liveEmbed.style.display = 'block';
            if (chatSection) chatSection.style.display = 'block';
        } else {
            if (placeholder) placeholder.style.display = 'flex';
            if (liveEmbed) liveEmbed.style.display = 'none';
            if (chatSection) chatSection.style.display = 'none';
        }
    }
    
    loadLiveEmbed() {
        const twitchEmbed = document.getElementById('twitchEmbed');
        const twitchChat = document.getElementById('twitchChat');
        const hostname = window.location.hostname || 'localhost';
        
        if (twitchEmbed && !twitchEmbed.src) {
            // Load Twitch stream embed
            twitchEmbed.src = `https://player.twitch.tv/?channel=${this.twitchChannel}&parent=${hostname}&autoplay=false&muted=false`;
            console.log('📺 Loaded Twitch embed');
        }
        
        if (twitchChat && !twitchChat.src) {
            // Load Twitch chat embed
            twitchChat.src = `https://www.twitch.tv/embed/${this.twitchChannel}/chat?parent=${hostname}&darkpopout`;
            console.log('💬 Loaded Twitch chat');
        }
    }
    
    updateViewerCount() {
        const viewerElement = document.getElementById('viewerCount');
        if (this.isLive && this.viewerCount > 0 && viewerElement) {
            viewerElement.style.display = 'flex';
            const viewerNumber = viewerElement.querySelector('.viewer-number');
            if (viewerNumber) {
                viewerNumber.textContent = window.ZabalUtils ? 
                    window.ZabalUtils.formatNumber(this.viewerCount) : 
                    this.viewerCount;
            }
        } else if (viewerElement) {
            viewerElement.style.display = 'none';
        }
    }
    
    updatePlatformStatus() {
        const twitchStatus = document.querySelector('.platform-link.twitch .platform-status');
        if (twitchStatus) {
            if (this.isLive) {
                twitchStatus.textContent = 'LIVE';
                twitchStatus.className = 'badge badge-live platform-status';
            } else {
                twitchStatus.textContent = 'OFFLINE';
                twitchStatus.className = 'badge badge-secondary platform-status';
            }
        }
    }
    
    updateHeroLiveStatus() {
        const heroStatus = document.getElementById('heroLiveStatus');
        if (heroStatus) {
            if (this.isLive) {
                heroStatus.textContent = 'LIVE NOW';
                heroStatus.className = 'live-indicator live';
            } else {
                heroStatus.textContent = 'Next: Wed 8PM';
                heroStatus.className = 'live-indicator offline';
            }
        }
    }
    
    handleOfflineState() {
        this.isLive = false;
        this.streamData = null;
        this.viewerCount = 0;
        this.updateStreamInterface();
    }
    
    setStreamReminder(event) {
        console.log('🔔 Setting stream reminder');
        
        // Calculate next stream time (next Wednesday 8 PM EST)
        const nextStream = new Date();
        const daysUntilWednesday = (3 - nextStream.getDay() + 7) % 7 || 7;
        nextStream.setDate(nextStream.getDate() + daysUntilWednesday);
        nextStream.setHours(20, 0, 0, 0); // 8 PM EST
        
        // Request notification permission
        if ('Notification' in window) {
            Notification.requestPermission().then(permission => {
                if (permission === 'granted') {
                    // Schedule notification (simplified - in production use service worker)
                    const timeUntilStream = nextStream.getTime() - Date.now();
                    if (timeUntilStream > 0 && timeUntilStream < 7 * 24 * 60 * 60 * 1000) { // Within a week
                        const reminderTime = Math.max(timeUntilStream - 10 * 60 * 1000, 5000); // 10 min before or 5 seconds for demo
                        
                        setTimeout(() => {
                            new Notification('🔴 ZABAL Stream Starting Soon!', {
                                body: 'Zaal is going live with Multi-chain Governance Deep Dive in 10 minutes',
                                icon: '/assets/images/zabal-logo.svg',
                                badge: '/assets/images/zabal-logo.svg',
                                tag: 'zabal-stream-reminder'
                            });
                        }, reminderTime);
                        
                        console.log(`⏰ Reminder set for ${new Date(Date.now() + reminderTime)}`);
                    }
                }
            });
        }
        
        // Visual feedback
        const button = event.target;
        const originalText = button.textContent;
        button.textContent = '✓ Reminder Set';
        button.disabled = true;
        
        setTimeout(() => {
            button.textContent = originalText;
            button.disabled = false;
        }, 3000);
        
        // Track reminder set
        window.trackEvent('stream_reminder_set', {
            nextStreamTime: nextStream.toISOString(),
            currentTime: new Date().toISOString()
        });
    }
    
    toggleFullscreen() {
        const embedContainer = document.querySelector('.stream-embed-container');
        if (embedContainer) {
            if (!document.fullscreenElement) {
                embedContainer.requestFullscreen().catch(err => {
                    console.log('Fullscreen failed:', err);
                });
            } else {
                document.exitFullscreen();
            }
        }
    }
    
    toggleChat() {
        const chatSection = document.getElementById('streamChat');
        if (chatSection) {
            const isVisible = chatSection.style.display !== 'none';
            chatSection.style.display = isVisible ? 'none' : 'block';
            
            window.trackEvent('chat_toggle', {
                visible: !isVisible,
                isLive: this.isLive
            });
        }
    }
    
    trackPlatformClick(linkElement) {
        const platform = linkElement.classList[1]; // e.g., 'twitch', 'youtube'
        console.log(`🔗 Platform click tracked: ${platform}`);
        
        window.trackEvent('platform_click', {
            platform: platform,
            source: 'streaming_hub',
            isLive: this.isLive
        });
    }
    
    handleVisibilityChange(event) {
        if (event.detail.hidden) {
            // Page is hidden, reduce check frequency
            this.stopStatusChecking();
            this.startStatusChecking(300000); // Check every 5 minutes
        } else {
            // Page is visible, resume normal checking
            this.stopStatusChecking();
            this.startStatusChecking();
        }
    }
    
    startStatusChecking(interval = 120000) { // Default: 2 minutes
        console.log(`⏱️ Starting status checks every ${interval / 1000} seconds`);
        this.checkInterval = setInterval(this.checkLiveStatus, interval);
    }
    
    stopStatusChecking() {
        if (this.checkInterval) {
            clearInterval(this.checkInterval);
            this.checkInterval = null;
            console.log('⏹️ Stopped status checking');
        }
    }
    
    destroy() {
        console.log('🗑️ Destroying streaming hub');
        this.stopStatusChecking();
        
        // Remove event listeners
        document.querySelectorAll('.reminder-btn, .notify-btn').forEach(btn => {
            btn.removeEventListener('click', this.setStreamReminder);
        });
        
        window.removeEventListener('zabal:visibility', this.handleVisibilityChange);
    }
    
    // Public API methods
    getStatus() {
        return {
            isLive: this.isLive,
            viewerCount: this.viewerCount,
            streamData: this.streamData,
            lastCheck: this.lastCheckTime
        };
    }
    
    forceCheck() {
        console.log('🔄 Forcing status check');
        return this.checkLiveStatus();
    }
}

// Initialize streaming hub when DOM loads
document.addEventListener('DOMContentLoaded', () => {
    console.log('🚀 Initializing ZABAL Streaming Hub');
    window.zabalStreaming = new ZabalStreamingHub();
});

// Cleanup on page unload
window.addEventListener('beforeunload', () => {
    if (window.zabalStreaming) {
        window.zabalStreaming.destroy();
    }
});

// Make setStreamReminder globally available for onclick handlers
window.setStreamReminder = function(event) {
    if (window.zabalStreaming) {
        window.zabalStreaming.setStreamReminder(event);
    }
};

window.toggleFullscreen = function() {
    if (window.zabalStreaming) {
        window.zabalStreaming.toggleFullscreen();
    }
};

// Export for module systems
if (typeof module !== 'undefined' && module.exports) {
    module.exports = ZabalStreamingHub;
}
