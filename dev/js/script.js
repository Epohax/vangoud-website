// Van Goud vzw - Main JavaScript

// Mobile Navigation Toggle
document.addEventListener('DOMContentLoaded', function() {
    const navToggle = document.querySelector('.nav-toggle');
    const navMenu = document.querySelector('.nav-menu');
    
    if (navToggle) {
        navToggle.addEventListener('click', function() {
            navMenu.classList.toggle('active');
            navToggle.classList.toggle('active');
            
            // Update aria-expanded for accessibility
            const isExpanded = navMenu.classList.contains('active');
            navToggle.setAttribute('aria-expanded', isExpanded);
        });
        
        // Close menu when clicking on a link
        const navLinks = document.querySelectorAll('.nav-link');
        navLinks.forEach(link => {
            link.addEventListener('click', function() {
                navMenu.classList.remove('active');
                navToggle.classList.remove('active');
                navToggle.setAttribute('aria-expanded', 'false');
            });
        });
        
        // Close menu when clicking outside
        document.addEventListener('click', function(event) {
            const isClickInsideNav = navToggle.contains(event.target) || navMenu.contains(event.target);
            if (!isClickInsideNav && navMenu.classList.contains('active')) {
                navMenu.classList.remove('active');
                navToggle.classList.remove('active');
                navToggle.setAttribute('aria-expanded', 'false');
            }
        });
    }
});

// Smooth scroll for anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        const href = this.getAttribute('href');
        if (href !== '#' && href !== '') {
            e.preventDefault();
            const target = document.querySelector(href);
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        }
    });
});

// Add active class to current page in navigation
const currentLocation = window.location.pathname.split('/').pop() || 'index.html';
const navLinks = document.querySelectorAll('.nav-link');

navLinks.forEach(link => {
    const linkPath = link.getAttribute('href');
    if (linkPath === currentLocation || 
        (currentLocation === '' && linkPath === 'index.html')) {
        link.classList.add('active');
    }
});

// Intersection Observer for fade-in animations
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver(function(entries) {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Observe elements for animation
document.addEventListener('DOMContentLoaded', function() {
    const animateElements = document.querySelectorAll('.value-card, .service-item, .char-card, .principle');
    
    animateElements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(20px)';
        el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(el);
    });
});

// Add hover effect to periodic cards
const periodicCards = document.querySelectorAll('.periodic-card, .periodic-mini');
periodicCards.forEach(card => {
    card.addEventListener('mouseenter', function() {
        this.style.transition = 'transform 0.3s ease';
    });
});

// Cookie Consent Banner for Van Goud vzw
(function() {
    'use strict';
    
    const COOKIE_NAME = 'vangoud_cookie_consent';
    const COOKIE_EXPIRY_DAYS = 365;
    
    function getCookieConsent() {
        const cookies = document.cookie.split(';');
        for (let cookie of cookies) {
            const [name, value] = cookie.trim().split('=');
            if (name === COOKIE_NAME) {
                return value;
            }
        }
        return null;
    }
    
    function setCookieConsent(value) {
        const expires = new Date();
        expires.setDate(expires.getDate() + COOKIE_EXPIRY_DAYS);
        document.cookie = `${COOKIE_NAME}=${value};expires=${expires.toUTCString()};path=/;SameSite=Lax`;
    }
    
    function setGoogleAnalytics(enabled) {
        if (enabled) {
            window['ga-disable-G-7FZMXVNVJD'] = false;
            if (typeof gtag === 'function') {
                gtag('consent', 'update', {
                    'analytics_storage': 'granted'
                });
            }
        } else {
            window['ga-disable-G-7FZMXVNVJD'] = true;
            if (typeof gtag === 'function') {
                gtag('consent', 'update', {
                    'analytics_storage': 'denied'
                });
            }
        }
    }
    
    function createCookieBanner() {
        const banner = document.createElement('div');
        banner.className = 'cookie-banner';
        banner.id = 'cookie-banner';
        banner.innerHTML = `
            <div class="cookie-content">
                <div class="cookie-text">
                    <h3>🍪 We gebruiken cookies</h3>
                    <p>We gebruiken cookies om uw ervaring te verbeteren en om te begrijpen hoe onze website wordt gebruikt. 
                    Door op "Accepteren" te klikken, stemt u in met het gebruik van alle cookies. 
                    Meer informatie vindt u in ons <a href="privacy.html">privacybeleid</a>.</p>
                </div>
                <div class="cookie-buttons">
                    <button class="cookie-btn cookie-btn-accept" id="cookie-accept">Accepteren</button>
                    <button class="cookie-btn cookie-btn-decline" id="cookie-decline">Weigeren</button>
                    <button class="cookie-btn cookie-btn-settings" id="cookie-settings">Instellingen</button>
                </div>
            </div>
        `;
        document.body.appendChild(banner);
        return banner;
    }
    
    function createSettingsModal() {
        const modal = document.createElement('div');
        modal.className = 'cookie-settings-modal';
        modal.id = 'cookie-settings-modal';
        modal.innerHTML = `
            <div class="cookie-settings-content">
                <button class="cookie-settings-close" id="cookie-settings-close">&times;</button>
                <h2>Cookie-instellingen</h2>
                <p>U kunt hieronder uw cookie-voorkeuren aanpassen. Essentiële cookies zijn nodig voor de werking van de website en kunnen niet worden uitgeschakeld.</p>
                
                <div class="cookie-option">
                    <div class="cookie-option-header">
                        <h3>Essentiële cookies</h3>
                        <div class="cookie-toggle active disabled" data-type="essential">
                            <span class="sr-only">Altijd actief</span>
                        </div>
                    </div>
                    <p class="cookie-option-description">Deze cookies zijn noodzakelijk voor de werking van de website en kunnen niet worden uitgeschakeld.</p>
                </div>
                
                <div class="cookie-option">
                    <div class="cookie-option-header">
                        <h3>Analytische cookies (Google Analytics)</h3>
                        <div class="cookie-toggle" id="analytics-toggle" data-type="analytics">
                            <span class="sr-only">In-/uitschakelen</span>
                        </div>
                    </div>
                    <p class="cookie-option-description">Deze cookies helpen ons te begrijpen hoe bezoekers onze website gebruiken, zodat we deze kunnen verbeteren.</p>
                </div>
                
                <div class="cookie-settings-actions">
                    <button class="btn btn-secondary" id="cookie-save-settings">Instellingen opslaan</button>
                    <button class="btn btn-primary" id="cookie-accept-all">Alles accepteren</button>
                </div>
            </div>
        `;
        document.body.appendChild(modal);
        return modal;
    }
    
    function showCookieBanner() {
        let banner = document.getElementById('cookie-banner');
        if (!banner) {
            banner = createCookieBanner();
            attachBannerEvents(banner);
        }
        setTimeout(() => banner.classList.add('show'), 100);
    }
    
    function hideCookieBanner() {
        const banner = document.getElementById('cookie-banner');
        if (banner) {
            banner.classList.remove('show');
        }
    }
    
    function showSettingsModal() {
        let modal = document.getElementById('cookie-settings-modal');
        if (!modal) {
            modal = createSettingsModal();
            attachModalEvents(modal);
        }
        const consent = getCookieConsent();
        const analyticsToggle = document.getElementById('analytics-toggle');
        if (analyticsToggle) {
            if (consent === 'all' || consent === 'analytics') {
                analyticsToggle.classList.add('active');
            } else {
                analyticsToggle.classList.remove('active');
            }
        }
        modal.classList.add('show');
    }
    
    function hideSettingsModal() {
        const modal = document.getElementById('cookie-settings-modal');
        if (modal) {
            modal.classList.remove('show');
        }
    }
    
    function attachBannerEvents(banner) {
        const acceptBtn = banner.querySelector('#cookie-accept');
        if (acceptBtn) {
            acceptBtn.addEventListener('click', function() {
                setCookieConsent('all');
                setGoogleAnalytics(true);
                hideCookieBanner();
            });
        }
        
        const declineBtn = banner.querySelector('#cookie-decline');
        if (declineBtn) {
            declineBtn.addEventListener('click', function() {
                setCookieConsent('essential');
                setGoogleAnalytics(false);
                hideCookieBanner();
            });
        }
        
        const settingsBtn = banner.querySelector('#cookie-settings');
        if (settingsBtn) {
            settingsBtn.addEventListener('click', function() {
                hideCookieBanner();
                showSettingsModal();
            });
        }
    }
    
    function attachModalEvents(modal) {
        const closeBtn = modal.querySelector('#cookie-settings-close');
        if (closeBtn) {
            closeBtn.addEventListener('click', hideSettingsModal);
        }
        
        modal.addEventListener('click', function(e) {
            if (e.target === modal) {
                hideSettingsModal();
            }
        });
        
        const analyticsToggle = modal.querySelector('#analytics-toggle');
        if (analyticsToggle) {
            analyticsToggle.addEventListener('click', function() {
                this.classList.toggle('active');
            });
        }
        
        const saveBtn = modal.querySelector('#cookie-save-settings');
        if (saveBtn) {
            saveBtn.addEventListener('click', function() {
                const analyticsEnabled = analyticsToggle.classList.contains('active');
                setCookieConsent(analyticsEnabled ? 'analytics' : 'essential');
                setGoogleAnalytics(analyticsEnabled);
                hideSettingsModal();
            });
        }
        
        const acceptAllBtn = modal.querySelector('#cookie-accept-all');
        if (acceptAllBtn) {
            acceptAllBtn.addEventListener('click', function() {
                setCookieConsent('all');
                setGoogleAnalytics(true);
                hideSettingsModal();
            });
        }
    }
    
    window.showCookieBanner = showCookieBanner;
    
    document.addEventListener('DOMContentLoaded', function() {
        const consent = getCookieConsent();
        if (!consent) {
            setTimeout(showCookieBanner, 1000);
            setGoogleAnalytics(false);
        } else if (consent === 'all' || consent === 'analytics') {
            setGoogleAnalytics(true);
        } else {
            setGoogleAnalytics(false);
        }
    });
})();