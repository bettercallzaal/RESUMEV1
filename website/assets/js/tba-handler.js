/**
 * TBA (To Be Added) Handler
 * Gracefully renders TBA fields in collaborations data
 * Adds visual indicators for incomplete information
 */

(function() {
    'use strict';

    /**
     * Check if a value is TBA
     */
    function isTBA(value) {
        if (typeof value === 'string') {
            return value === 'TBA' || value.trim() === '';
        }
        if (Array.isArray(value)) {
            return value.length === 0 || (value.length === 1 && value[0] === 'TBA');
        }
        return false;
    }

    /**
     * Render TBA value with appropriate styling
     */
    function renderTBA(label = '') {
        return `<span class="tba-value" title="Information to be added">
            <span class="tba-icon">📝</span>
            <span class="tba-text">${label || 'Details coming soon'}</span>
        </span>`;
    }

    /**
     * Format collaboration field for display
     */
    function formatCollaborationField(field, value) {
        if (isTBA(value)) {
            return renderTBA();
        }

        // Handle arrays
        if (Array.isArray(value)) {
            if (value.length === 0) {
                return renderTBA();
            }
            return value.map(item => 
                isTBA(item) ? renderTBA() : `<span class="field-value">${escapeHtml(item)}</span>`
            ).join(', ');
        }

        // Handle strings
        return `<span class="field-value">${escapeHtml(value)}</span>`;
    }

    /**
     * Escape HTML to prevent XSS
     */
    function escapeHtml(text) {
        const div = document.createElement('div');
        div.textContent = text;
        return div.innerHTML;
    }

    /**
     * Count TBA fields in a collaboration object
     */
    function countTBAFields(collaboration) {
        let count = 0;
        const fields = [
            'firstInteraction',
            'yearsActive',
            'relationshipType',
            'collaborationTypes',
            'notableCollaborations'
        ];

        fields.forEach(field => {
            if (isTBA(collaboration[field])) {
                count++;
            }
        });

        return count;
    }

    /**
     * Add TBA indicator badge to collaboration card
     */
    function addTBAIndicator(element, tbaCount) {
        if (tbaCount === 0) return;

        const badge = document.createElement('span');
        badge.className = 'tba-badge';
        badge.setAttribute('data-tba-count', tbaCount);
        badge.innerHTML = `<span class="tba-badge-icon">📝</span> ${tbaCount} field${tbaCount > 1 ? 's' : ''} pending`;
        badge.title = `${tbaCount} field${tbaCount > 1 ? 's need' : ' needs'} information`;

        element.appendChild(badge);
    }

    // Export utilities to global scope for use in data-loader.js
    window.TBAHandler = {
        isTBA,
        renderTBA,
        formatCollaborationField,
        countTBAFields,
        addTBAIndicator
    };

    console.log('[TBA Handler] ✅ Loaded');

})();
