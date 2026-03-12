/**
 * ZABAL CMS Data Loader
 * Fetches JSON content and renders sections dynamically
 * Includes fallback handling and error recovery
 * 
 * JSON FILE MAPPING:
 * - hero.json       → #hero section (name, title, subtitle, metrics, ctas, chainBadges)
 * - zabal.json      → #zabal-overview section (intro, evolution, benefits, roadmap, cta)
 * - projects.json   → #projects-gallery section (projectCards with metrics/tech/actions)
 * - founder.json    → #founder-identity section (journey, foundation, philosophy, mission)
 * - timeline.json   → Timeline events (education, career, projects) - not currently rendered
 * - stream.json     → #streaming-hub section (schedule, platforms, highlights)
 * - community.json  → #community + #contact sections (items, contact info)
 * - footer.json     → Footer content (brand, navigation, social, copyright)
 * 
 * DEBUG: Set CONFIG.debug = true to enable verbose logging
 * PERFORMANCE: Uses MutationObserver to detect dynamically loaded sections
 */

(function() {
    'use strict';

    // Determine base path - works for both root and subdirectory deployments
    const getBasePath = () => {
        // Try multiple strategies to find the correct base path
        const pathname = window.location.pathname;
        
        // Strategy 1: If we're at root or an HTML file at root
        if (pathname === '/' || pathname === '/index.html' || pathname === '/index-new.html') {
            return '/';
        }
        
        // Strategy 2: Get directory from pathname
        const lastSlash = pathname.lastIndexOf('/');
        const dir = pathname.substring(0, lastSlash + 1);
        
        // Strategy 3: Check if we're in a subdirectory (e.g., /website/)
        if (dir.includes('/website/')) {
            return dir;
        }
        
        return dir || '/';
    };

    // Test multiple fetch paths and use the one that works
    const testFetchPaths = async () => {
        const testPaths = [
            '/data/',           // Absolute from root (preferred for Vercel)
            './data/',          // Relative to current
            'data/',            // Relative without dot
            getBasePath() + 'data/'  // Computed base path
        ];
        
        console.log('[ZABAL CMS] 🔍 Testing fetch paths...');
        
        for (const path of testPaths) {
            try {
                console.log('[ZABAL CMS] 🔄 Testing path:', path + 'hero.json');
                const response = await fetch(path + 'hero.json', { method: 'HEAD' });
                console.log('[ZABAL CMS] 📡 Response:', response.status, response.statusText, 'for', path);
                if (response.ok) {
                    console.log('[ZABAL CMS] ✅ Working data path found:', path);
                    return path;
                }
            } catch (e) {
                console.log('[ZABAL CMS] ⚠️ Path failed:', path, e.message);
                // Continue to next path
            }
        }
        
        // Default fallback
        console.warn('[ZABAL CMS] ⚠️ No working path found, using default /data/');
        return '/data/';
    };

    // Configuration - dataPath will be set after testing
    const CONFIG = {
        dataPath: '/data/', // Default, will be updated
        sections: ['hero', 'zabal', 'projects', 'founder', 'stream', 'community', 'footer', 'timeline'],
        retryAttempts: 2,
        retryDelay: 500,
        debug: true // Enable debug logging
    };

    // Cache for loaded data
    const dataCache = {};

    // Track loading state
    let sectionsLoaded = 0;
    const totalSections = CONFIG.sections.length;

    /**
     * Debug logger
     */
    function debugLog(type, ...args) {
        if (!CONFIG.debug) return;
        const prefix = `[ZABAL CMS]`;
        const timestamp = new Date().toISOString().split('T')[1].split('.')[0];
        switch(type) {
            case 'info': console.log(`${prefix} [${timestamp}] 📦`, ...args); break;
            case 'success': console.log(`${prefix} [${timestamp}] ✅`, ...args); break;
            case 'warn': console.warn(`${prefix} [${timestamp}] ⚠️`, ...args); break;
            case 'error': console.error(`${prefix} [${timestamp}] ❌`, ...args); break;
            case 'fetch': console.log(`${prefix} [${timestamp}] 🔄`, ...args); break;
            case 'render': console.log(`${prefix} [${timestamp}] 🎨`, ...args); break;
            case 'section': console.log(`${prefix} [${timestamp}] 📄`, ...args); break;
            case 'timing': console.log(`${prefix} [${timestamp}] ⏱️`, ...args); break;
        }
    }

    /**
     * Fetch JSON data with retry logic
     */
    // Track JSON versions for change detection
    const jsonVersions = {};
    
    async function fetchJSON(filename, attempts = CONFIG.retryAttempts) {
        const url = `${CONFIG.dataPath}${filename}.json`;
        const fetchStart = performance.now();
        
        debugLog('fetch', 'FETCHING:', url);
        
        try {
            // Force fresh fetch - no caching for frequent updates
            const response = await fetch(url, {
                cache: 'no-store',
                headers: {
                    'Cache-Control': 'no-cache',
                    'Pragma': 'no-cache'
                }
            });
            debugLog('fetch', 'FETCH RESULT:', response.status, response.statusText, url);
            
            if (!response.ok) {
                throw new Error(`HTTP ${response.status}: ${response.statusText}`);
            }
            const data = await response.json();
            const fetchEnd = performance.now();
            
            // Track version changes
            const dataHash = JSON.stringify(data).length; // Simple hash
            const prevHash = jsonVersions[filename];
            if (prevHash && prevHash !== dataHash) {
                debugLog('info', `JSON CHANGED: ${filename} (prev: ${prevHash}, new: ${dataHash})`);
            }
            jsonVersions[filename] = dataHash;
            
            dataCache[filename] = data;
            debugLog('success', `LOADED: ${filename} in ${(fetchEnd - fetchStart).toFixed(2)}ms`);
            return data;
        } catch (error) {
            debugLog('error', 'JSON LOAD ERROR:', filename, error.message);
            
            if (attempts > 0) {
                debugLog('warn', `Retrying ${filename}.json (${attempts} attempts left)`);
                await new Promise(resolve => setTimeout(resolve, CONFIG.retryDelay));
                return fetchJSON(filename, attempts - 1);
            }
            debugLog('error', `Failed to load ${filename}.json after all retries:`, error.message);
            return null;
        }
    }

    /**
     * Escape HTML to prevent XSS
     */
    function escapeHTML(str) {
        if (typeof str !== 'string') return str;
        const div = document.createElement('div');
        div.textContent = str;
        return div.innerHTML;
    }

    /**
     * Render Hero Section
     */
    function renderHero(data, container) {
        if (!data || !container) return false;
        const startTime = performance.now();
        debugLog('render', 'RENDER START: hero section');

        try {
            // Update name and title
            const nameEl = container.querySelector('.hero-name');
            const titleEl = container.querySelector('.hero-title');
            if (nameEl) nameEl.textContent = data.name;
            if (titleEl) titleEl.textContent = data.title;

            // Update subtitle
            const subtitleEl = container.querySelector('.hero-subtitle');
            if (subtitleEl && data.subtitle) {
                subtitleEl.innerHTML = `
                    <span class="location-badge">${escapeHTML(data.subtitle.locationBadge)}</span> building 
                    <strong class="zabal-highlight">${escapeHTML(data.subtitle.highlight)}</strong> — ${escapeHTML(data.subtitle.description)}
                `;
            }

            // Update metrics
            const metricGrid = container.querySelector('.metric-grid');
            if (metricGrid && data.metrics) {
                metricGrid.innerHTML = data.metrics.map(m => `
                    <div class="metric-item">
                        <span class="metric-number">${escapeHTML(m.number)}</span>
                        <span class="metric-label">${escapeHTML(m.label)}</span>
                    </div>
                `).join('');
            }

            // Update CTAs
            const actionsEl = container.querySelector('.hero-actions');
            if (actionsEl && data.ctas) {
                actionsEl.innerHTML = data.ctas.map(cta => `
                    <a href="${escapeHTML(cta.href)}" class="${escapeHTML(cta.class)}">
                        <span class="cta-icon">${cta.icon}</span>
                        <span class="cta-text">${escapeHTML(cta.text)}</span>
                        ${cta.liveIndicator ? '<span class="live-indicator" id="heroLiveStatus">LIVE NOW</span>' : ''}
                    </a>
                `).join('');
            }

            // Update status
            const statusText = container.querySelector('.status-text');
            if (statusText && data.status) {
                statusText.textContent = data.status.text;
            }

            // Update chain badges
            const chainsLabel = container.querySelector('.chains-label');
            const chainBadges = container.querySelector('.chain-badges');
            if (chainsLabel && data.chainBadges) {
                chainsLabel.textContent = data.chainBadges.label;
            }
            if (chainBadges && data.chainBadges?.chains) {
                chainBadges.innerHTML = data.chainBadges.chains.map(chain => `
                    <div class="chain-badge ${escapeHTML(chain.class)}">
                        <span class="chain-icon">${chain.icon}</span>
                        <span class="chain-name">${escapeHTML(chain.name)}</span>
                        <span class="chain-purpose">${escapeHTML(chain.purpose)}</span>
                    </div>
                `).join('');
            }

            // Update scroll indicator
            const scrollText = container.querySelector('.scroll-text');
            if (scrollText && data.scrollIndicator) {
                scrollText.textContent = data.scrollIndicator.text;
            }

            debugLog('timing', `RENDER COMPLETE: hero section (${(performance.now() - startTime).toFixed(2)}ms)`);
            return true;
        } catch (error) {
            debugLog('error', 'RENDER FAILED: hero section', error.message);
            console.error('❌ Error rendering hero:', error);
            return false;
        }
    }

    /**
     * Render ZABAL Section
     */
    function renderZabal(data, container) {
        if (!data || !container) return false;
        const startTime = performance.now();
        debugLog('render', 'RENDER START: zabal section');

        try {
            // Section header
            const sectionTitle = container.querySelector('.section-title');
            const sectionSubtitle = container.querySelector('.section-subtitle');
            const sectionTagline = container.querySelector('.section-tagline');
            
            if (sectionTitle) sectionTitle.textContent = data.sectionHeader.title;
            if (sectionSubtitle) sectionSubtitle.textContent = data.sectionHeader.subtitle;
            if (sectionTagline) sectionTagline.textContent = data.sectionHeader.tagline;

            // Intro block
            const introBlock = container.querySelector('.intro-block');
            if (introBlock && data.intro) {
                const blockTitle = introBlock.querySelector('.block-title');
                const blockContent = introBlock.querySelector('.block-content');
                if (blockTitle) blockTitle.textContent = data.intro.title;
                if (blockContent) {
                    blockContent.innerHTML = data.intro.paragraphs.map((p, i) => 
                        `<p ${i === 0 ? 'class="lead-text"' : ''}>${escapeHTML(p)}</p>`
                    ).join('');
                }
            }

            // Evolution timeline
            const evolutionSteps = container.querySelector('.evolution-steps');
            if (evolutionSteps && data.evolution?.steps) {
                evolutionSteps.innerHTML = data.evolution.steps.map((step, i) => `
                    <div class="evolution-step ${step.status}">
                        <div class="step-visual">
                            <div class="step-icon ${step.status === 'current' ? 'zabal-icon' : ''}">${step.icon}</div>
                            ${step.status !== 'current' ? '<div class="step-connector"></div>' : ''}
                        </div>
                        <div class="step-content">
                            <h4 class="step-title">${escapeHTML(step.title)}</h4>
                            <p class="step-description">${escapeHTML(step.description)}</p>
                            <div class="step-learning">
                                <strong>${step.vision ? 'Vision' : 'Insight'}:</strong> ${escapeHTML(step.vision || step.insight)}
                            </div>
                        </div>
                    </div>
                `).join('');
            }

            // Benefits grid
            const benefitsGrid = container.querySelector('.benefits-grid');
            if (benefitsGrid && data.benefits?.cards) {
                benefitsGrid.innerHTML = data.benefits.cards.map(card => `
                    <div class="benefit-card ${card.id} card">
                        <div class="benefit-header">
                            <div class="benefit-icon">${card.icon}</div>
                            <h4 class="benefit-title">${escapeHTML(card.title)}</h4>
                        </div>
                        <p class="benefit-description">${escapeHTML(card.description)}</p>
                        <div class="benefit-${card.badges[0]?.class?.includes('chain') ? 'chains' : 'features'}">
                            ${card.badges.map(b => `<span class="badge ${escapeHTML(b.class)}">${escapeHTML(b.text)}</span>`).join('')}
                        </div>
                    </div>
                `).join('');
            }

            // Roadmap
            const roadmapTimeline = container.querySelector('.roadmap-timeline');
            if (roadmapTimeline && data.roadmap?.phases) {
                roadmapTimeline.innerHTML = data.roadmap.phases.map(phase => `
                    <div class="roadmap-phase ${phase.phaseClass}">
                        <div class="phase-header">
                            <span class="phase-label">${escapeHTML(phase.label)}</span>
                            <span class="phase-status badge ${escapeHTML(phase.statusClass)}">${escapeHTML(phase.status)}</span>
                        </div>
                        <div class="phase-content">
                            <h4 class="phase-title">${escapeHTML(phase.title)}</h4>
                            <ul class="phase-items">
                                ${phase.items.map(item => `<li>${escapeHTML(item)}</li>`).join('')}
                            </ul>
                        </div>
                    </div>
                `).join('');
            }

            // CTA block
            const ctaBlock = container.querySelector('.cta-block');
            if (ctaBlock && data.cta) {
                const ctaTitle = ctaBlock.querySelector('.cta-title');
                const ctaDesc = ctaBlock.querySelector('.cta-description');
                const ctaActions = ctaBlock.querySelector('.cta-actions');
                
                if (ctaTitle) ctaTitle.textContent = data.cta.title;
                if (ctaDesc) ctaDesc.textContent = data.cta.description;
                if (ctaActions) {
                    ctaActions.innerHTML = data.cta.actions.map(a => 
                        `<a href="${escapeHTML(a.href)}" class="${escapeHTML(a.class)}">${escapeHTML(a.text)}</a>`
                    ).join('');
                }
            }

            debugLog('timing', `RENDER COMPLETE: zabal section (${(performance.now() - startTime).toFixed(2)}ms)`);
            return true;
        } catch (error) {
            debugLog('error', 'RENDER FAILED: zabal section', error.message);
            console.error('❌ Error rendering zabal:', error);
            return false;
        }
    }

    /**
     * Render Projects Section
     */
    function renderProjects(data, container) {
        if (!data || !container) return false;
        const startTime = performance.now();
        debugLog('render', 'RENDER START: projects section');

        try {
            // Section header
            const sectionTitle = container.querySelector('.section-title');
            const sectionSubtitle = container.querySelector('.section-subtitle');
            const sectionTagline = container.querySelector('.section-tagline');
            
            if (sectionTitle) sectionTitle.textContent = data.sectionHeader.title;
            if (sectionSubtitle) sectionSubtitle.textContent = data.sectionHeader.subtitle;
            if (sectionTagline) sectionTagline.textContent = data.sectionHeader.tagline;

            // Projects grid
            const projectsGrid = container.querySelector('.projects-grid');
            if (projectsGrid && data.projectCards) {
                projectsGrid.innerHTML = data.projectCards.map(project => {
                    const statusClass = project.featured ? 'featured zabal-project' : 
                                       project.status.class === 'badge-secondary' ? 'paused' : 'active';
                    
                    let metricsHTML = '';
                    if (project.metrics) {
                        metricsHTML = `
                            <div class="project-metrics">
                                ${project.metrics.map(m => `
                                    <div class="metric-item">
                                        <span class="metric-number">${escapeHTML(m.number)}</span>
                                        <span class="metric-label">${escapeHTML(m.label)}</span>
                                    </div>
                                `).join('')}
                            </div>
                        `;
                    }

                    let learningsHTML = '';
                    if (project.learnings) {
                        learningsHTML = `
                            <div class="project-learning">
                                ${project.learnings.map(l => `
                                    <div class="learning-item">
                                        <strong>${escapeHTML(l.label)}:</strong> ${escapeHTML(l.text)}
                                    </div>
                                `).join('')}
                            </div>
                        `;
                    }

                    let techHTML = '';
                    if (project.tech) {
                        techHTML = `
                            <div class="project-tech">
                                ${project.tech.map(t => `<span class="badge ${escapeHTML(t.class)}">${escapeHTML(t.text)}</span>`).join('')}
                            </div>
                        `;
                    }

                    let featuresHTML = '';
                    if (project.features) {
                        featuresHTML = `
                            <div class="project-features">
                                ${project.features.map(f => `<span class="badge ${escapeHTML(f.class)}">${escapeHTML(f.text)}</span>`).join('')}
                            </div>
                        `;
                    }

                    return `
                        <div class="project-card ${statusClass} ${project.id} card">
                            <div class="project-header">
                                <div class="project-status">
                                    <span class="badge ${escapeHTML(project.status.class)}">${escapeHTML(project.status.text)}</span>
                                </div>
                                <div class="project-icon">${project.icon}</div>
                            </div>
                            <div class="project-content">
                                <h3 class="project-title">${escapeHTML(project.title)}</h3>
                                <p class="project-tagline">${escapeHTML(project.tagline)}</p>
                                <p class="project-description">${escapeHTML(project.description)}</p>
                                ${metricsHTML}
                                ${learningsHTML}
                                ${techHTML}
                                ${featuresHTML}
                            </div>
                            <div class="project-actions">
                                ${project.actions.map(a => `
                                    <a href="${escapeHTML(a.href)}" class="${escapeHTML(a.class)}"${a.external ? ' target="_blank"' : ''}>${escapeHTML(a.text)}</a>
                                `).join('')}
                            </div>
                        </div>
                    `;
                }).join('');
            }

            // Evolution text
            const evolutionText = container.querySelector('.evolution-text');
            if (evolutionText && data.evolution) {
                const h3 = evolutionText.querySelector('h3');
                const p = evolutionText.querySelector('p');
                if (h3) h3.textContent = data.evolution.title;
                if (p) p.textContent = data.evolution.description;
            }

            debugLog('timing', `RENDER COMPLETE: projects section (${(performance.now() - startTime).toFixed(2)}ms)`);
            return true;
        } catch (error) {
            debugLog('error', 'RENDER FAILED: projects section', error.message);
            console.error('❌ Error rendering projects:', error);
            return false;
        }
    }

    /**
     * Render Founder Section
     */
    function renderFounder(data, container) {
        if (!data || !container) return false;
        const startTime = performance.now();
        debugLog('render', 'RENDER START: founder section');

        try {
            // Section header
            const sectionTitle = container.querySelector('.section-title');
            const sectionSubtitle = container.querySelector('.section-subtitle');
            if (sectionTitle) sectionTitle.textContent = data.sectionHeader.title;
            if (sectionSubtitle) sectionSubtitle.textContent = data.sectionHeader.subtitle;

            // Journey steps
            const journeySteps = container.querySelector('.journey-steps');
            if (journeySteps && data.journey?.steps) {
                journeySteps.innerHTML = data.journey.steps.map((step, i) => `
                    <div class="journey-step ${step.id} ${step.current ? 'current' : ''}">
                        <div class="step-location">
                            <div class="location-icon">${step.locationIcon}</div>
                            <div class="location-details">
                                <h4 class="location-name">${escapeHTML(step.locationName)}</h4>
                                <span class="location-duration">${escapeHTML(step.duration)}</span>
                            </div>
                        </div>
                        <div class="step-content">
                            <p class="step-description">
                                <strong>${escapeHTML(step.company)}</strong> - ${escapeHTML(step.description)}
                            </p>
                            <div class="step-achievements">
                                ${step.badges.map(b => `<span class="badge ${escapeHTML(b.class)}">${escapeHTML(b.text)}</span>`).join('')}
                            </div>
                        </div>
                    </div>
                    ${i < data.journey.steps.length - 1 ? '<div class="journey-connector">→</div>' : ''}
                `).join('');
            }

            // Territory hubs
            const territoryHubs = container.querySelector('.territory-hubs');
            if (territoryHubs && data.journey?.territory?.hubs) {
                territoryHubs.innerHTML = data.journey.territory.hubs.map(hub => `
                    <div class="hub-item">
                        <span class="hub-icon">${hub.icon}</span>
                        <span class="hub-name">${escapeHTML(hub.name)}</span>
                        <span class="hub-role">${escapeHTML(hub.role)}</span>
                    </div>
                `).join('');
            }

            // Foundation cards
            const foundationGrid = container.querySelector('.foundation-grid');
            if (foundationGrid && data.foundation?.cards) {
                foundationGrid.innerHTML = data.foundation.cards.map(card => `
                    <div class="foundation-card ${card.id} card">
                        <div class="foundation-header">
                            <div class="foundation-icon">${card.icon}</div>
                            <h4 class="foundation-title">${escapeHTML(card.title)}</h4>
                        </div>
                        <div class="foundation-content">
                            ${card.items.map(item => `<p><strong>${escapeHTML(item.label)}</strong> - ${escapeHTML(item.text)}</p>`).join('')}
                        </div>
                        <div class="foundation-connection">
                            <span class="connection-text">→ ${escapeHTML(card.connection)}</span>
                        </div>
                    </div>
                `).join('');
            }

            // Philosophy quote
            const philosophyQuote = container.querySelector('.philosophy-quote');
            const philosophyAttribution = container.querySelector('.philosophy-attribution');
            if (philosophyQuote && data.philosophy) {
                philosophyQuote.textContent = data.philosophy.quote;
            }
            if (philosophyAttribution && data.philosophy) {
                philosophyAttribution.textContent = `— ${data.philosophy.attribution}`;
            }

            // Philosophy pillars
            const philosophyPillars = container.querySelector('.philosophy-pillars');
            if (philosophyPillars && data.philosophy?.pillars) {
                philosophyPillars.innerHTML = data.philosophy.pillars.map(pillar => `
                    <div class="pillar-item">
                        <div class="pillar-icon">${pillar.icon}</div>
                        <h4 class="pillar-title">${escapeHTML(pillar.title)}</h4>
                        <p class="pillar-description">${escapeHTML(pillar.description)}</p>
                    </div>
                `).join('');
            }

            // Mission
            const missionStatement = container.querySelector('.mission-statement .lead-text');
            if (missionStatement && data.mission) {
                missionStatement.textContent = data.mission.statement;
            }

            const focusTitle = container.querySelector('.focus-title');
            if (focusTitle && data.mission) {
                focusTitle.textContent = data.mission.focusTitle;
            }

            const focusGrid = container.querySelector('.focus-grid');
            if (focusGrid && data.mission?.focusItems) {
                focusGrid.innerHTML = data.mission.focusItems.map(item => `
                    <div class="focus-item">
                        <span class="focus-icon">${item.icon}</span>
                        <span class="focus-text">${escapeHTML(item.text)}</span>
                    </div>
                `).join('');
            }

            debugLog('timing', `RENDER COMPLETE: founder section (${(performance.now() - startTime).toFixed(2)}ms)`);
            return true;
        } catch (error) {
            debugLog('error', 'RENDER FAILED: founder section', error.message);
            console.error('❌ Error rendering founder:', error);
            return false;
        }
    }

    /**
     * Render Stream Section
     */
    function renderStream(data, container) {
        if (!data || !container) return false;
        const startTime = performance.now();
        debugLog('render', 'RENDER START: stream section');

        try {
            // Section header
            const sectionTitle = container.querySelector('.section-title');
            const streamingTagline = container.querySelector('.streaming-tagline');
            if (sectionTitle) sectionTitle.textContent = data.sectionHeader.title;
            if (streamingTagline) streamingTagline.textContent = data.sectionHeader.tagline;

            // Placeholder content
            const placeholderTitle = container.querySelector('.placeholder-title');
            const placeholderSubtitle = container.querySelector('.placeholder-subtitle');
            if (placeholderTitle && data.placeholder) {
                placeholderTitle.textContent = data.placeholder.title;
            }
            if (placeholderSubtitle && data.placeholder) {
                placeholderSubtitle.textContent = data.placeholder.subtitle;
            }

            // Schedule
            const scheduleList = container.querySelector('.schedule-list');
            if (scheduleList && data.schedule?.items) {
                scheduleList.innerHTML = data.schedule.items.map(item => `
                    <div class="schedule-item ${item.featured ? 'featured' : ''} card">
                        <div class="schedule-header">
                            <div class="schedule-day">${escapeHTML(item.day)}</div>
                            <div class="schedule-time">${escapeHTML(item.time)}</div>
                        </div>
                        <div class="schedule-content">
                            <h4 class="schedule-topic">${escapeHTML(item.topic)}</h4>
                            <p class="schedule-description">${escapeHTML(item.description)}</p>
                        </div>
                        ${item.hasReminder ? '<div class="schedule-actions"><button class="btn btn-ghost reminder-btn">Set Reminder</button></div>' : ''}
                    </div>
                `).join('');
            }

            // Platforms
            const platformLinks = container.querySelector('.platform-links');
            if (platformLinks && data.platforms?.links) {
                platformLinks.innerHTML = data.platforms.links.map(platform => `
                    <a href="${escapeHTML(platform.href)}" class="platform-link ${platform.class} card" target="_blank">
                        <div class="platform-info">
                            <span class="platform-icon">${platform.icon}</span>
                            <div class="platform-details">
                                <span class="platform-name">${escapeHTML(platform.name)}</span>
                                <span class="platform-desc">${escapeHTML(platform.description)}</span>
                            </div>
                        </div>
                        ${platform.showLive ? '<span class="badge badge-live platform-status">LIVE</span>' : ''}
                    </a>
                `).join('');
            }

            // Highlights
            const highlightsList = container.querySelector('.highlights-list');
            if (highlightsList && data.highlights?.items) {
                highlightsList.innerHTML = data.highlights.items.map(item => `
                    <div class="highlight-item card">
                        <div class="highlight-thumbnail">
                            <div class="thumbnail-placeholder">${item.thumbnail}</div>
                            <div class="highlight-duration">${escapeHTML(item.duration)}</div>
                        </div>
                        <div class="highlight-content">
                            <h4 class="highlight-title">${escapeHTML(item.title)}</h4>
                            <p class="highlight-desc">${escapeHTML(item.description)}</p>
                            <div class="highlight-stats">
                                <span class="highlight-views">${escapeHTML(item.views)}</span>
                                <span class="highlight-date">${escapeHTML(item.date)}</span>
                            </div>
                        </div>
                    </div>
                `).join('');
            }

            debugLog('timing', `RENDER COMPLETE: stream section (${(performance.now() - startTime).toFixed(2)}ms)`);
            return true;
        } catch (error) {
            debugLog('error', 'RENDER FAILED: stream section', error.message);
            console.error('❌ Error rendering stream:', error);
            return false;
        }
    }

    /**
     * Render Community Section (in index-new.html)
     */
    function renderCommunity(data) {
        if (!data) return false;
        const startTime = performance.now();
        debugLog('render', 'RENDER START: community section');

        try {
            // Community section
            const communitySection = document.getElementById('community');
            if (communitySection && data.items) {
                const communityGrid = communitySection.querySelector('.community-grid');
                if (communityGrid) {
                    communityGrid.innerHTML = data.items.map(item => `
                        <div class="community-item">
                            <h3>${escapeHTML(item.title)}</h3>
                            <p>${escapeHTML(item.description)}</p>
                            <a href="${escapeHTML(item.href)}" class="community-link" target="_blank">${escapeHTML(item.linkText)}</a>
                        </div>
                    `).join('');
                }
            }

            // Contact section
            const contactSection = document.getElementById('contact');
            if (contactSection && data.contact) {
                const introHeading = contactSection.querySelector('.contact-intro h3');
                const introDesc = contactSection.querySelector('.contact-intro .lead-text');
                if (introHeading) introHeading.textContent = data.contact.intro.heading;
                if (introDesc) introDesc.textContent = data.contact.intro.description;

                const collabTypes = contactSection.querySelector('.collaboration-types');
                if (collabTypes) {
                    collabTypes.innerHTML = data.contact.collaborationTypes.map(type => `
                        <div class="collab-item">
                            <h4>${escapeHTML(type.title)}</h4>
                            <p>${escapeHTML(type.description)}</p>
                        </div>
                    `).join('');
                }

                const primaryTitle = contactSection.querySelector('.contact-primary h4');
                const primaryEmail = contactSection.querySelector('.contact-email');
                const primaryNote = contactSection.querySelector('.contact-primary p:last-child');
                if (primaryTitle) primaryTitle.textContent = data.contact.primary.title;
                if (primaryEmail) {
                    primaryEmail.textContent = data.contact.primary.email;
                    primaryEmail.href = `mailto:${data.contact.primary.email}`;
                }
                if (primaryNote) primaryNote.textContent = data.contact.primary.note;

                const socialGrid = contactSection.querySelector('.social-grid');
                if (socialGrid) {
                    socialGrid.innerHTML = data.contact.social.links.map(link => `
                        <a href="${escapeHTML(link.href)}" class="social-item" target="_blank">
                            <span class="social-icon">${link.icon}</span>
                            <span class="social-name">${escapeHTML(link.name)}</span>
                        </a>
                    `).join('');
                }
            }

            debugLog('timing', `RENDER COMPLETE: community section (${(performance.now() - startTime).toFixed(2)}ms)`);
            return true;
        } catch (error) {
            debugLog('error', 'RENDER FAILED: community section', error.message);
            console.error('❌ Error rendering community:', error);
            return false;
        }
    }

    /**
     * Render top achievements preview on homepage
     */
    function renderAchievementsPreview(data) {
        let section = document.getElementById('achievements-preview');
        if (!section) {
            const host = document.getElementById('achievements-container');
            if (host) {
                host.innerHTML = `
                    <section id="achievements-preview" class="achievements-preview-section" aria-label="Top achievements">
                        <div class="section-container">
                            <div class="section-header">
                                <h2 class="section-title">Top 3 Achievements</h2>
                                <p class="section-subtitle">A quick snapshot before the full journey</p>
                            </div>
                            <div class="achievements-grid" id="achievementsGrid"></div>
                            <div class="achievements-actions">
                                <a href="#timeline" class="btn btn-ghost">View Full Timeline</a>
                            </div>
                        </div>
                    </section>
                `;
                section = document.getElementById('achievements-preview');
            }
        }
        if (!section || !data?.events) return false;

        const grid = section.querySelector('#achievementsGrid');
        if (!grid) return false;

        const topThree = [...data.events]
            .map(event => {
                let score = 0;
                if (event.featured) score += 3;
                if (event.importance === 'core') score += 2;
                if (event.importance === 'supporting') score += 1;
                return { event, score };
            })
            .sort((a, b) => {
                if (b.score !== a.score) return b.score - a.score;
                return new Date(b.event.date) - new Date(a.event.date);
            })
            .slice(0, 3)
            .map(item => item.event);

        if (topThree.length === 0) return false;

        grid.innerHTML = topThree.map(event => {
            const dateLabel = (event.date || '').slice(0, 7).replace('-', '/') || event.year || '';
            const summary = (event.summary || '').length > 170
                ? `${event.summary.slice(0, 167)}...`
                : (event.summary || '');

            return `
                <article class="achievement-card card" aria-label="${escapeHTML(event.title)}">
                    <span class="achievement-date">${escapeHTML(dateLabel)}</span>
                    <h3 class="achievement-title">${escapeHTML(event.title)}</h3>
                    <p class="achievement-summary">${escapeHTML(summary)}</p>
                </article>
            `;
        }).join('');

        return true;
    }

    /**
     * Render Timeline Section - GrandTimeline-inspired
     */
    function renderTimeline(data, container) {
        if (!data || !container) return false;
        const startTime = performance.now();
        debugLog('render', 'RENDER START: timeline section (GrandTimeline style)');

        try {
            const categories = data.categories || {};
            
            // Store data globally for modal access
            window.__TIMELINE_DATA = data;

            // Render top achievements preview on home page, if present
            renderAchievementsPreview(data);
            
            // Section header
            const titleEl = container.querySelector('.timeline-title');
            const subtitleEl = container.querySelector('.timeline-subtitle');
            const descEl = container.querySelector('.timeline-description');
            if (titleEl) titleEl.textContent = data.sectionHeader?.title || 'The Journey';
            if (subtitleEl) subtitleEl.textContent = data.sectionHeader?.subtitle || '';
            if (descEl) descEl.textContent = data.sectionHeader?.description || '';

            // Category filter buttons
            const legend = container.querySelector('#timelineLegend');
            const allCountEl = container.querySelector('[data-count="all"]');
            if (legend && categories) {
                // Count events per category
                const categoryCounts = {};
                data.events.forEach(event => {
                    categoryCounts[event.category] = (categoryCounts[event.category] || 0) + 1;
                });
                
                // Update "All" count
                if (allCountEl) {
                    allCountEl.textContent = data.events.length;
                }
                
                // Render category filter buttons
                legend.innerHTML = Object.entries(categories).map(([key, cat]) => {
                    const count = categoryCounts[key] || 0;
                    if (count === 0) return ''; // Don't show empty categories
                    return `
                        <button class="filter-btn" data-filter="${key}" aria-pressed="false" style="--cat-color: ${cat.color}">
                            <span class="filter-icon">${cat.icon}</span>
                            <span class="filter-label">${escapeHTML(cat.label)}</span>
                            <span class="filter-count">${count}</span>
                        </button>
                    `;
                }).join('');
                
                // Add filter click handlers
                const filterContainer = container.querySelector('.timeline-filters');
                if (filterContainer) {
                    filterContainer.addEventListener('click', (e) => {
                        const btn = e.target.closest('.filter-btn');
                        if (!btn) return;
                        
                        const filter = btn.dataset.filter;
                        
                        // Update active state
                        filterContainer.querySelectorAll('.filter-btn').forEach(b => {
                            b.classList.remove('active');
                            b.setAttribute('aria-pressed', 'false');
                        });
                        btn.classList.add('active');
                        btn.setAttribute('aria-pressed', 'true');
                        
                        // Apply filter
                        applyTimelineFilter(filter, container);
                    });
                }
            }

            // Timeline events - chronological order (no era grouping)
            const timelineEvents = container.querySelector('#timelineEvents');
            if (timelineEvents && data.events) {
                // Sort all events by date descending (newest first)
                const sortedEvents = [...data.events].sort((a, b) => new Date(b.date) - new Date(a.date));

                let html = '';
                let currentYear = null;
                
                sortedEvents.forEach((event, globalIndex) => {
                    const year = event.year.split('-')[0];
                    const category = categories[event.category] || { label: 'Event', color: '#10b981', icon: '📌' };
                    const isLeft = globalIndex % 2 === 0;
                    
                    // Add year marker if new year
                    if (year !== currentYear) {
                        currentYear = year;
                        html += `
                            <div class="year-marker" data-year-marker="${year}" id="year-${year}">
                                <span class="year-marker-text">${year}</span>
                            </div>
                        `;
                    }
                    
                    html += `
                        <article class="timeline-card ${isLeft ? 'left' : 'right'} ${event.isCurrent ? 'current' : ''}" 
                                 role="listitem"
                                 data-event-id="${event.id}"
                                 data-event-slug="${event.slug || ''}"
                                 data-category="${event.category}"
                                 data-importance="${event.importance || ''}"
                                 data-featured="${event.featured ? 'true' : 'false'}"
                                 data-era="${event.era || ''}"
                                 tabindex="0"
                                 aria-label="${escapeHTML(event.title)} - ${event.year}">
                            
                            <!-- Card Content -->
                            <div class="card-content">
                                <div class="card-header">
                                    <span class="card-category" style="--cat-color: ${category.color}">
                                        ${category.icon} ${escapeHTML(category.label)}
                                    </span>
                                    <span class="card-date">${escapeHTML(event.year)}</span>
                                </div>
                                
                                <h3 class="card-title">${escapeHTML(event.title)}</h3>
                                ${event.location ? `<p class="card-location">📍 ${escapeHTML(event.location)}</p>` : ''}
                                
                                <p class="card-summary">${escapeHTML(event.summary || event.description)}</p>
                                
                                ${event.highlights?.length ? `
                                    <div class="card-tags">
                                        ${event.highlights.slice(0, 3).map(h => 
                                            `<span class="card-tag">${escapeHTML(h)}</span>`
                                        ).join('')}
                                    </div>
                                ` : ''}
                                
                                <button class="card-expand" aria-label="View details for ${escapeHTML(event.title)}">
                                    Read more →
                                </button>
                            </div>
                        </article>
                    `;
                });
                
                timelineEvents.innerHTML = html;
                
                // Add click handlers for cards
                timelineEvents.querySelectorAll('.timeline-card').forEach(card => {
                    const cardContent = card.querySelector('.card-content');
                    const expandBtn = card.querySelector('.card-expand');
                    
                    // Mobile: tap to expand/collapse inline
                    // Desktop: click to navigate to detail page
                    const isMobile = window.innerWidth <= 768;
                    
                    if (expandBtn) {
                        expandBtn.addEventListener('click', (e) => {
                            e.preventDefault();
                            e.stopPropagation();

                            if (isMobile) {
                                // Mobile: toggle expanded state
                                cardContent.classList.toggle('expanded');
                                
                                // Update button text
                                if (cardContent.classList.contains('expanded')) {
                                    expandBtn.textContent = 'Show less';
                                } else {
                                    expandBtn.textContent = 'Read more';
                                }
                            } else {
                                // Desktop: navigate to detail page
                                const slug = (card.dataset.eventSlug || '').trim();
                                if (slug) {
                                    window.location.href = `/timeline/${encodeURIComponent(slug)}`;
                                } else {
                                    // Fallback to modal if no slug
                                    const eventId = card.dataset.eventId;
                                    const eventData = data.events.find(e => e.id === eventId);
                                    if (eventData && window.openEventModal) {
                                        window.openEventModal(eventData, categories);
                                    }
                                }
                            }
                        });
                    }
                    
                    // Desktop: card click opens detail page
                    if (!isMobile) {
                        card.addEventListener('click', (e) => {
                            // Don't trigger if clicking the expand button
                            if (e.target.closest('.card-expand')) return;
                            
                            const eventId = card.dataset.eventId;
                            const eventData = data.events.find(e => e.id === eventId);
                            if (eventData && window.openEventModal) {
                                window.openEventModal(eventData, categories);
                            }
                        });
                        
                        card.addEventListener('keydown', (e) => {
                            if (e.key === 'Enter' || e.key === ' ') {
                                e.preventDefault();
                                const eventId = card.dataset.eventId;
                                const eventData = data.events.find(e => e.id === eventId);
                                if (eventData && window.openEventModal) {
                                    window.openEventModal(eventData, categories);
                                }
                            }
                        });
                    }
                });
            }

            // Milestones/Stats
            const statsContainer = container.querySelector('.timeline-stats');
            if (statsContainer && data.milestones) {
                const communityEl = statsContainer.querySelector('[data-milestone="communities"]');
                const volumeEl = statsContainer.querySelector('[data-milestone="volume"]');
                const exploitsEl = statsContainer.querySelector('[data-milestone="exploits"]');
                const governanceEl = statsContainer.querySelector('[data-milestone="governance"]');
                
                if (communityEl) communityEl.textContent = data.milestones.communities;
                if (volumeEl) volumeEl.textContent = data.milestones.volume;
                if (exploitsEl) exploitsEl.textContent = data.milestones.exploits;
                if (governanceEl) governanceEl.textContent = data.milestones.governanceWeeks;
            }

            // Initialize search
            initTimelineSearch(container, data);
            // Initialize mode controls
            initTimelineModes(container);

            // Apply URL-driven state (shareable timeline views)
            const params = new URLSearchParams(window.location.search);
            const initialFilter = params.get('timelineFilter') || 'all';
            const initialQuery = params.get('timelineSearch') || '';
            const initialMode = params.get('timelineMode') || 'comprehensive';

            const filterContainer = container.querySelector('.timeline-filters');
            if (filterContainer) {
                const targetBtn = filterContainer.querySelector(`.filter-btn[data-filter="${initialFilter}"]`) 
                    || filterContainer.querySelector('.filter-btn[data-filter="all"]');
                if (targetBtn) {
                    filterContainer.querySelectorAll('.filter-btn').forEach(b => {
                        b.classList.remove('active');
                        b.setAttribute('aria-pressed', 'false');
                    });
                    targetBtn.classList.add('active');
                    targetBtn.setAttribute('aria-pressed', 'true');
                }
            }

            const searchInput = container.querySelector('#timelineSearch');
            if (searchInput && initialQuery) {
                searchInput.value = initialQuery;
            }

            container.dataset.activeFilter = initialFilter;
            container.dataset.activeSearch = initialQuery;
            container.dataset.activeMode = initialMode;
            setActiveTimelineModeButton(container, initialMode);
            document.body.classList.toggle('resume-featured-mode', initialMode === 'featured');
            updateTimelineVisibility(container);

            debugLog('timing', `RENDER COMPLETE: timeline section (${(performance.now() - startTime).toFixed(2)}ms)`);
            return true;
        } catch (error) {
            debugLog('error', 'RENDER FAILED: timeline section', error.message);
            console.error('❌ Error rendering timeline:', error);
            return false;
        }
    }

    /**
     * Apply timeline filter by category
     */
    function applyTimelineFilter(filter, container) {
        container.dataset.activeFilter = filter;
        persistTimelineState(container);
        updateTimelineVisibility(container);
        debugLog('info', `Timeline filter applied: ${filter}`);
    }

    /**
     * Apply timeline search
     */
    function applyTimelineSearch(query, container) {
        container.dataset.activeSearch = query || '';
        persistTimelineState(container);
        updateTimelineVisibility(container);
        const normalizedQuery = (query || '').toLowerCase().trim();
        const timelineEvents = container.querySelector('#timelineEvents');
        const visibleCards = timelineEvents
            ? Array.from(timelineEvents.querySelectorAll('.timeline-card')).filter(c => c.getAttribute('aria-hidden') !== 'true').length
            : 0;
        debugLog('info', `Timeline search: "${normalizedQuery}" + filter → ${visibleCards} visible`);
    }

    function applyTimelineMode(mode, container) {
        const allowed = new Set(['comprehensive', 'one-page', 'featured']);
        const nextMode = allowed.has(mode) ? mode : 'comprehensive';
        container.dataset.activeMode = nextMode;
        setActiveTimelineModeButton(container, nextMode);
        document.body.classList.toggle('resume-featured-mode', nextMode === 'featured');
        persistTimelineState(container);
        updateTimelineVisibility(container);
        debugLog('info', `Timeline mode applied: ${nextMode}`);
    }

    function setActiveTimelineModeButton(container, mode) {
        const buttons = container.querySelectorAll('.timeline-mode-btn');
        buttons.forEach(btn => {
            const isActive = btn.dataset.mode === mode;
            btn.classList.toggle('active', isActive);
            btn.setAttribute('aria-pressed', isActive ? 'true' : 'false');
        });
    }

    function persistTimelineState(container) {
        const params = new URLSearchParams(window.location.search);
        const filter = container.dataset.activeFilter || 'all';
        const search = (container.dataset.activeSearch || '').trim();
        const mode = container.dataset.activeMode || 'comprehensive';

        if (filter && filter !== 'all') params.set('timelineFilter', filter);
        else params.delete('timelineFilter');

        if (search) params.set('timelineSearch', search);
        else params.delete('timelineSearch');

        if (mode && mode !== 'comprehensive') params.set('timelineMode', mode);
        else params.delete('timelineMode');

        const query = params.toString();
        const nextUrl = `${window.location.pathname}${query ? `?${query}` : ''}${window.location.hash || ''}`;
        window.history.replaceState({}, '', nextUrl);
    }

    function updateTimelineVisibility(container) {
        const timelineEvents = container.querySelector('#timelineEvents');
        const searchResultsCount = container.querySelector('#searchResultsCount');
        const searchClear = container.querySelector('#searchClear');
        if (!timelineEvents) return;

        const cards = timelineEvents.querySelectorAll('.timeline-card');
        const eraMarkers = timelineEvents.querySelectorAll('.era-marker');
        const yearMarkers = timelineEvents.querySelectorAll('.year-marker');
        const activeFilter = container.dataset.activeFilter || 'all';
        const normalizedQuery = (container.dataset.activeSearch || '').toLowerCase().trim();
        const activeMode = container.dataset.activeMode || 'comprehensive';

        if (searchClear) {
            searchClear.style.display = normalizedQuery ? 'block' : 'none';
        }

        const onePageCandidates = [];
        const featuredCandidates = [];

        cards.forEach(card => {
            const category = card.dataset.category;
            const importance = card.dataset.importance;
            const isFeatured = card.dataset.featured === 'true';
            const title = card.querySelector('.card-title')?.textContent?.toLowerCase() || '';
            const summary = card.querySelector('.card-summary')?.textContent?.toLowerCase() || '';
            const categoryText = card.querySelector('.card-category')?.textContent?.toLowerCase() || '';
            const year = card.querySelector('.card-date')?.textContent?.toLowerCase() || '';
            const tags = Array.from(card.querySelectorAll('.card-tag')).map(t => t.textContent.toLowerCase()).join(' ');

            const matchesFilter = activeFilter === 'all' || category === activeFilter;
            const matchesSearch = !normalizedQuery || `${title} ${summary} ${categoryText} ${year} ${tags}`.includes(normalizedQuery);
            const baseVisible = matchesFilter && matchesSearch;

            const strongCategories = new Set(['career', 'learning', 'governance', 'productions', 'tech', 'milestones']);
            const onePageMatch = importance === 'core' || isFeatured || (importance === 'supporting' && strongCategories.has(category));
            const featuredMatch = importance === 'core' || isFeatured;

            if (baseVisible && onePageMatch) onePageCandidates.push(card);
            if (baseVisible && featuredMatch) featuredCandidates.push(card);

            card.dataset._baseVisible = baseVisible ? 'true' : 'false';
            card.dataset._onePageMatch = onePageMatch ? 'true' : 'false';
            card.dataset._featuredMatch = featuredMatch ? 'true' : 'false';

            card.classList.toggle('filtered-out', !matchesFilter);
            card.classList.toggle('search-hidden', !matchesSearch);
            card.classList.remove('mode-hidden');
            card.classList.remove('filtered-in');
            card.setAttribute('aria-hidden', 'true');
        });

        let modeVisibleSet = new Set();
        if (activeMode === 'comprehensive') {
            modeVisibleSet = new Set(Array.from(cards).filter(c => c.dataset._baseVisible === 'true'));
        } else if (activeMode === 'one-page') {
            modeVisibleSet = new Set(onePageCandidates.slice(0, 18));
        } else {
            modeVisibleSet = new Set(featuredCandidates);
        }

        cards.forEach(card => {
            const visible = modeVisibleSet.has(card);
            card.classList.toggle('mode-hidden', !visible);
            card.classList.toggle('filtered-in', visible);
            card.setAttribute('aria-hidden', visible ? 'false' : 'true');
        });

        eraMarkers.forEach(marker => {
            let nextSibling = marker.nextElementSibling;
            let hasVisibleCard = false;
            while (nextSibling && !nextSibling.classList.contains('era-marker')) {
                if (nextSibling.classList.contains('timeline-card') && nextSibling.getAttribute('aria-hidden') !== 'true') {
                    hasVisibleCard = true;
                    break;
                }
                nextSibling = nextSibling.nextElementSibling;
            }
            marker.classList.toggle('filtered-out', !hasVisibleCard);
            marker.classList.toggle('search-hidden', !hasVisibleCard);
            marker.setAttribute('aria-hidden', hasVisibleCard ? 'false' : 'true');
        });

        yearMarkers.forEach(marker => {
            let nextSibling = marker.nextElementSibling;
            let hasVisibleCard = false;
            while (nextSibling && !nextSibling.classList.contains('year-marker') && !nextSibling.classList.contains('era-marker')) {
                if (nextSibling.classList.contains('timeline-card') && nextSibling.getAttribute('aria-hidden') !== 'true') {
                    hasVisibleCard = true;
                    break;
                }
                nextSibling = nextSibling.nextElementSibling;
            }
            marker.classList.toggle('filtered-out', !hasVisibleCard);
            marker.classList.toggle('search-hidden', !hasVisibleCard);
        });

        const visibleCount = Array.from(cards).filter(c => c.getAttribute('aria-hidden') !== 'true').length;
        if (searchResultsCount) {
            if (normalizedQuery) {
                searchResultsCount.textContent = visibleCount === 0
                    ? 'No events found'
                    : `${visibleCount} event${visibleCount === 1 ? '' : 's'} found`;
            } else {
                searchResultsCount.textContent = activeMode === 'one-page'
                    ? `${visibleCount} resume-ready events`
                    : activeMode === 'featured'
                        ? `${visibleCount} featured/core events`
                        : '';
            }
        }

        const liveRegion = document.getElementById('timeline-live-region');
        if (liveRegion) {
            const filterText = activeFilter === 'all' ? 'all categories' : activeFilter;
            const searchText = normalizedQuery ? ` matching "${normalizedQuery}"` : '';
            const modeText = activeMode === 'one-page' ? 'one-page resume mode' : activeMode === 'featured' ? 'featured resume mode' : 'comprehensive mode';
            liveRegion.textContent = `Showing ${visibleCount} events in ${filterText}${searchText} using ${modeText}`;
        }
    }

    /**
     * Initialize timeline search
     */
    function initTimelineSearch(container, data) {
        const searchInput = container.querySelector('#timelineSearch');
        const searchClear = container.querySelector('#searchClear');
        
        if (!searchInput) return;
        
        let debounceTimer;
        
        searchInput.addEventListener('input', (e) => {
            clearTimeout(debounceTimer);
            debounceTimer = setTimeout(() => {
                applyTimelineSearch(e.target.value, container);
            }, 200);
        });
        
        if (searchClear) {
            searchClear.addEventListener('click', () => {
                searchInput.value = '';
                applyTimelineSearch('', container);
                searchInput.focus();
            });
        }
        
        debugLog('info', 'Timeline search initialized');
    }

    function initTimelineModes(container) {
        const modeButtons = container.querySelectorAll('.timeline-mode-btn');
        const printBtn = container.querySelector('#timelinePrintBtn');
        if (!modeButtons.length) return;

        modeButtons.forEach(btn => {
            btn.addEventListener('click', () => {
                const mode = btn.dataset.mode || 'comprehensive';
                applyTimelineMode(mode, container);
            });
        });

        if (printBtn) {
            printBtn.addEventListener('click', () => {
                if ((container.dataset.activeMode || 'comprehensive') !== 'featured') {
                    applyTimelineMode('featured', container);
                }
                setTimeout(() => window.print(), 80);
            });
        }
    }

    /**
     * Section loaded callback
     */
    function onSectionLoaded(sectionName, success) {
        sectionsLoaded++;
        
        if (success) {
            debugLog('section', `SECTION LOADED: ${sectionName} (${sectionsLoaded}/${totalSections})`);
        } else {
            debugLog('warn', `SECTION FALLBACK: ${sectionName} using static HTML`);
        }

        // Check if all sections are loaded
        if (sectionsLoaded >= totalSections) {
            // Dispatch contentLoaded event for animations
            document.dispatchEvent(new Event('contentLoaded'));
            debugLog('success', `ALL SECTIONS LOADED (${sectionsLoaded}/${totalSections}) - contentLoaded event dispatched`);
            
            // Expose debug info globally
            window.__Z_CMS_LOADED = true;
            window.__Z_SECTIONS_LOADED = sectionsLoaded;
            window.__Z_CMS_BASEPATH = CONFIG.dataPath;
            window.__Z_ERRORS = [];
            
            // Performance mark
            if (window.performance && window.performance.mark) {
                performance.mark('zabal-content-loaded');
            }
        }
    }

    /**
     * Initialize section rendering
     */
    async function initSection(sectionName, containerId, renderFn) {
        const container = document.getElementById(containerId) || document.querySelector(`#${containerId}`);
        
        // For sections loaded via section-loader, wait for them
        if (!container) {
            // Will be handled after section-loader completes
            return { sectionName, containerId, renderFn, pending: true };
        }

        const data = await fetchJSON(sectionName);
        const success = data ? renderFn(data, container) : false;
        onSectionLoaded(sectionName, success);
        return { sectionName, success };
    }

    /**
     * Main initialization
     */
    async function init() {
        const initStartTime = performance.now();
        debugLog('info', '========================================');
        debugLog('info', 'ZABAL CMS Data Loader initializing...');
        debugLog('info', '========================================');
        debugLog('info', 'Window location:', window.location.href);
        debugLog('info', 'Pathname:', window.location.pathname);
        debugLog('info', 'Protocol:', window.location.protocol);
        debugLog('info', 'Host:', window.location.host);

        // Wait for DOM to be ready
        if (document.readyState === 'loading') {
            debugLog('info', 'Waiting for DOMContentLoaded...');
            await new Promise(resolve => document.addEventListener('DOMContentLoaded', resolve));
        }
        debugLog('info', 'DOM ready, testing fetch paths...');

        // Test and set the correct data path
        CONFIG.dataPath = await testFetchPaths();
        debugLog('info', 'Using data path:', CONFIG.dataPath);

        debugLog('info', 'Starting content load...');

        // Only load community data if the section exists
        const communityContainer = document.getElementById('community');
        if (communityContainer) {
            const communityData = await fetchJSON('community');
            if (communityData) {
                renderCommunity(communityData);
                onSectionLoaded('community', true);
            } else {
                onSectionLoaded('community', false);
            }
        } else {
            debugLog('info', 'Community section not found, skipping...');
            onSectionLoaded('community', true); // Mark as loaded since it's not needed
        }

        // For dynamically loaded sections, we need to wait for section-loader
        // Set up a MutationObserver to detect when sections are loaded
        const observer = new MutationObserver(async (mutations) => {
            for (const mutation of mutations) {
                for (const node of mutation.addedNodes) {
                    if (node.nodeType === Node.ELEMENT_NODE) {
                        // Check for hero section
                        if (node.id === 'hero' || node.querySelector?.('#hero')) {
                            const heroContainer = node.id === 'hero' ? node : node.querySelector('#hero');
                            const heroData = await fetchJSON('hero');
                            const success = heroData ? renderHero(heroData, heroContainer) : false;
                            onSectionLoaded('hero', success);
                        }

                        // Check for zabal section
                        if (node.id === 'zabal-overview' || node.querySelector?.('#zabal-overview')) {
                            const zabalContainer = node.id === 'zabal-overview' ? node : node.querySelector('#zabal-overview');
                            const zabalData = await fetchJSON('zabal');
                            const success = zabalData ? renderZabal(zabalData, zabalContainer) : false;
                            onSectionLoaded('zabal', success);
                        }

                        // Check for projects section
                        if (node.id === 'projects-gallery' || node.querySelector?.('#projects-gallery')) {
                            const projectsContainer = node.id === 'projects-gallery' ? node : node.querySelector('#projects-gallery');
                            const projectsData = await fetchJSON('projects');
                            const success = projectsData ? renderProjects(projectsData, projectsContainer) : false;
                            onSectionLoaded('projects', success);
                        }

                        // Check for founder section
                        if (node.id === 'founder-identity' || node.querySelector?.('#founder-identity')) {
                            const founderContainer = node.id === 'founder-identity' ? node : node.querySelector('#founder-identity');
                            const founderData = await fetchJSON('founder');
                            const success = founderData ? renderFounder(founderData, founderContainer) : false;
                            onSectionLoaded('founder', success);
                        }

                        // Check for streaming section
                        if (node.id === 'streaming-hub' || node.querySelector?.('#streaming-hub')) {
                            const streamContainer = node.id === 'streaming-hub' ? node : node.querySelector('#streaming-hub');
                            const streamData = await fetchJSON('stream');
                            const success = streamData ? renderStream(streamData, streamContainer) : false;
                            onSectionLoaded('stream', success);
                        }

                        // Check for timeline section
                        if (node.id === 'timeline' || node.querySelector?.('#timeline')) {
                            const timelineContainer = node.id === 'timeline' ? node : node.querySelector('#timeline');
                            const timelineData = await fetchJSON('timeline');
                            const success = timelineData ? renderTimeline(timelineData, timelineContainer) : false;
                            onSectionLoaded('timeline', success);
                        }
                    }
                }
            }
        });

        // Start observing
        observer.observe(document.body, { childList: true, subtree: true });

        // Listen for sections loaded event from index.html section-loader
        window.addEventListener('zabal:sections-loaded', async () => {
            debugLog('info', '📡 Received zabal:sections-loaded event, checking for timeline...');
            const timelineContainer = document.getElementById('timeline');
            if (timelineContainer && !dataCache.timeline) {
                debugLog('info', '🔍 Timeline container found via event listener, fetching data...');
                const timelineData = await fetchJSON('timeline');
                const success = timelineData ? renderTimeline(timelineData, timelineContainer) : false;
                onSectionLoaded('timeline', success);
            }
            if (document.getElementById('achievements-container') || document.getElementById('achievements-preview')) {
                const timelineData = dataCache.timeline || await fetchJSON('timeline');
                if (timelineData) {
                    renderAchievementsPreview(timelineData);
                }
            }
        });

        // Also check for sections that might already be loaded
        setTimeout(async () => {
            const heroContainer = document.getElementById('hero');
            if (heroContainer && !dataCache.hero) {
                const heroData = await fetchJSON('hero');
                const success = heroData ? renderHero(heroData, heroContainer) : false;
                onSectionLoaded('hero', success);
            }

            const zabalContainer = document.getElementById('zabal-overview');
            if (zabalContainer && !dataCache.zabal) {
                const zabalData = await fetchJSON('zabal');
                const success = zabalData ? renderZabal(zabalData, zabalContainer) : false;
                onSectionLoaded('zabal', success);
            }

            const projectsContainer = document.getElementById('projects-gallery');
            if (projectsContainer && !dataCache.projects) {
                const projectsData = await fetchJSON('projects');
                const success = projectsData ? renderProjects(projectsData, projectsContainer) : false;
                onSectionLoaded('projects', success);
            }

            const founderContainer = document.getElementById('founder-identity');
            if (founderContainer && !dataCache.founder) {
                const founderData = await fetchJSON('founder');
                const success = founderData ? renderFounder(founderData, founderContainer) : false;
                onSectionLoaded('founder', success);
            }

            const streamContainer = document.getElementById('streaming-hub');
            if (streamContainer && !dataCache.stream) {
                const streamData = await fetchJSON('stream');
                const success = streamData ? renderStream(streamData, streamContainer) : false;
                onSectionLoaded('stream', success);
            }

            const timelineContainer = document.getElementById('timeline');
            if (timelineContainer && !dataCache.timeline) {
                debugLog('info', '🔍 Timeline container found in fallback check, fetching data...');
                const timelineData = await fetchJSON('timeline');
                const success = timelineData ? renderTimeline(timelineData, timelineContainer) : false;
                onSectionLoaded('timeline', success);
            }

            if (document.getElementById('achievements-container') || document.getElementById('achievements-preview')) {
                const timelineData = dataCache.timeline || await fetchJSON('timeline');
                if (timelineData) {
                    renderAchievementsPreview(timelineData);
                }
            }
        }, 500);

        // Footer is handled separately (not dynamically loaded)
        onSectionLoaded('footer', true);
        // Timeline will be loaded by MutationObserver or setTimeout fallback
    }

    // Export for external use
    window.ZabalCMS = {
        init,
        fetchJSON,
        renderHero,
        renderZabal,
        renderProjects,
        renderFounder,
        renderStream,
        renderCommunity,
        renderAchievementsPreview,
        getCache: () => dataCache,
        getConfig: () => CONFIG,
        getBasePath,
        debugLog
    };

    // Auto-initialize
    init();

})();
