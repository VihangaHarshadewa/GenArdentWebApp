// ===== GEN-ARDENT IMMIGRATION - MASTER JAVASCRIPT =====

// ===== LOADER =====
document.addEventListener('DOMContentLoaded', function () {
    setTimeout(() => {
        const loader = document.getElementById('pageLoader');
        if (loader) loader.classList.add('hidden');
    }, 700); // Small delay for smooth transition
});

// ===== DARK MODE =====
function updateDarkModeIcon() {
    const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
    document.querySelectorAll('.dark-mode-toggle i').forEach(icon => {
        icon.className = isDark ? 'bi bi-sun' : 'bi bi-moon-stars';
    });
}

function initDarkMode() {
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme === 'dark') {
        document.documentElement.setAttribute('data-theme', 'dark');
    }
    updateDarkModeIcon();
}

function toggleDarkMode() {
    const current = document.documentElement.getAttribute('data-theme');
    if (current === 'dark') {
        document.documentElement.removeAttribute('data-theme');
        localStorage.setItem('theme', 'light');
    } else {
        document.documentElement.setAttribute('data-theme', 'dark');
        localStorage.setItem('theme', 'dark');
    }
    updateDarkModeIcon();
}

initDarkMode();

// ===== SCROLL REVEAL =====
const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
        }
    });
}, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });

document.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));

// ===== SCROLL TOP =====
const scrollTopBtn = document.getElementById('scrollTopBtn');
if (scrollTopBtn) {
    window.addEventListener('scroll', () => {
        if (window.scrollY > 500) {
            scrollTopBtn.classList.add('show');
        } else {
            scrollTopBtn.classList.remove('show');
        }
    });
}
function scrollToTop() {
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

// ===== NAVBAR SCROLL =====
const navbar = document.getElementById('mainNav');
if (navbar) {
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.style.boxShadow = '0 4px 20px rgba(0,0,0,0.08)';
        } else {
            navbar.style.boxShadow = 'none';
        }
    });
}

// ===== SEARCH SYSTEM =====
function handleSearch(e) {
    if (e) e.preventDefault();
    const query = document.getElementById('globalSearch')?.value?.trim();
    if (query) {
        window.location.href = 'pages/search-results.html?q=' + encodeURIComponent(query);
    }
    return false;
}

// ===== RECOMMENDATION ENGINE =====
const recommendations = {
    study: {
        title: 'Study Permit Pathway',
        text: 'Based on your goal, we recommend applying for a Canadian Study Permit. With our partner universities, you can secure up to 50% scholarships. We will guide you through university selection, SOP preparation, and visa application.',
        service: 'pages/services/canada-immigration.html#study'
    },
    work: {
        title: 'Work Permit & LMIA Pathway',
        text: 'For working in Canada, we recommend the LMIA-supported Work Permit route. Canada urgently needs healthcare professionals and skilled trades workers. We will match your profile with Canadian employers.',
        service: 'pages/services/canada-immigration.html#work'
    },
    migrate: {
        title: 'Express Entry & PNP Pathway',
        text: 'For permanent residency, we recommend the Express Entry system or Provincial Nominee Programs. Our consultants will assess your CRS score, improve your profile, and submit the strongest application.',
        service: 'pages/services/canada-immigration.html'
    },
    family: {
        title: 'Family Sponsorship Pathway',
        text: 'For family reunification, we recommend the Spousal Sponsorship or Parent & Grandparent Program. Our legal team handles complex documentation to ensure your loved ones can join you in Canada.',
        service: 'pages/services/canada-immigration.html#family'
    }
};

function recommendService(type, btn) {
    document.querySelectorAll('.interest-btn').forEach(b => b.classList.remove('active'));
    if (btn) btn.classList.add('active');
    const result = document.getElementById('recommendationResult');
    const title = document.getElementById('recTitle');
    const text = document.getElementById('recText');
    if (title) title.textContent = recommendations[type].title;
    if (text) text.textContent = recommendations[type].text;
    if (result) result.classList.add('show');
}

// ===== ANIMATED COUNTERS =====
const counterObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const counter = entry.target;
            const target = parseInt(counter.getAttribute('data-target'));
            const duration = 2000;
            const start = performance.now();

            function updateCounter(currentTime) {
                const elapsed = currentTime - start;
                const progress = Math.min(elapsed / duration, 1);
                const easeOut = 1 - Math.pow(1 - progress, 3);
                const current = Math.floor(easeOut * target);
                let suffix = '';
                if (target === 95) suffix = '%';
                else if (target === 15) suffix = '+';
                else suffix = '+';
                counter.textContent = current.toLocaleString() + suffix;
                if (progress < 1) {
                    requestAnimationFrame(updateCounter);
                }
            }
            requestAnimationFrame(updateCounter);
            counterObserver.unobserve(counter);
        }
    });
}, { threshold: 0.5 });

document.querySelectorAll('.stat-number').forEach(counter => counterObserver.observe(counter));

// ===== NEWSLETTER =====
function handleNewsletter(e) {
    if (e) e.preventDefault();
    const email = document.getElementById('newsletterEmail')?.value;
    if (email) {
        const success = document.getElementById('newsletterSuccess');
        if (success) {
            success.classList.remove('d-none');
            document.getElementById('newsletterEmail').value = '';
            setTimeout(() => success.classList.add('d-none'), 4000);
        }
        // Store in localStorage for demo
        let subscribers = JSON.parse(localStorage.getItem('subscribers') || '[]');
        subscribers.push({ email: email, date: new Date().toISOString() });
        localStorage.setItem('subscribers', JSON.stringify(subscribers));
    }
    return false;
}

// ===== CHATBOT =====
function toggleChatbot() {
    const panel = document.getElementById('chatbotPanel');
    if (panel) panel.classList.toggle('open');
}

const chatbotResponses = {
    'visa process': 'Our visa process typically takes 3-6 months depending on the program. We handle everything from document preparation to submission. Would you like to book a consultation?',
    'study abroad': 'Great choice! We partner with 50+ Canadian universities. Popular programs include Computer Science, Nursing, and Business. Shall we check your eligibility?',
    'consultation': 'You can book a free consultation with our ICCRC-regulated consultants. We have offices in Colombo, Galle, and Halifax. Which location works for you?',
    'work visa': 'Canada needs skilled workers! We specialize in LMIA-supported work permits for healthcare, IT, and trades. Let us assess your profile.',
    'default': 'Thank you for your message! Our team will review your query and get back to you shortly. For immediate assistance, please book a consultation or call us at +94 11 234 5678.'
};

function sendQuickReply(topic) {
    const messages = document.getElementById('chatbotMessages');
    if (!messages) return;

    const userMsg = document.createElement('div');
    userMsg.className = 'chat-msg user';
    userMsg.textContent = topic;
    messages.appendChild(userMsg);

    setTimeout(() => {
        const botMsg = document.createElement('div');
        botMsg.className = 'chat-msg bot';
        botMsg.innerHTML = '<div class="fw-bold mb-1" style="color:var(--primary);"><i class="bi bi-robot me-1"></i>Assistant</div>' + (chatbotResponses[topic] || chatbotResponses['default']);
        messages.appendChild(botMsg);
        messages.scrollTop = messages.scrollHeight;
    }, 500);

    messages.scrollTop = messages.scrollHeight;
}

function handleChatbotSubmit(e) {
    if (e) e.preventDefault();
    const input = document.getElementById('chatbotInput');
    const text = input?.value?.trim();
    if (!text) return false;

    const messages = document.getElementById('chatbotMessages');
    if (!messages) return false;

    const userMsg = document.createElement('div');
    userMsg.className = 'chat-msg user';
    userMsg.textContent = text;
    messages.appendChild(userMsg);
    input.value = '';

    // Simple keyword matching
    let response = chatbotResponses['default'];
    const lower = text.toLowerCase();
    if (lower.includes('study') || lower.includes('student')) response = chatbotResponses['study abroad'];
    else if (lower.includes('work') || lower.includes('job')) response = chatbotResponses['work visa'];
    else if (lower.includes('consult') || lower.includes('book')) response = chatbotResponses['consultation'];
    else if (lower.includes('visa') || lower.includes('process')) response = chatbotResponses['visa process'];

    setTimeout(() => {
        const botMsg = document.createElement('div');
        botMsg.className = 'chat-msg bot';
        botMsg.innerHTML = '<div class="fw-bold mb-1" style="color:var(--primary);"><i class="bi bi-robot me-1"></i>Assistant</div>' + response;
        messages.appendChild(botMsg);
        messages.scrollTop = messages.scrollHeight;
    }, 800);

    messages.scrollTop = messages.scrollHeight;
    return false;
}

// ===== FORM VALIDATION =====
function validateForm(formId) {
    const form = document.getElementById(formId);
    if (!form) return false;

    let valid = true;
    const required = form.querySelectorAll('[required]');
    required.forEach(field => {
        if (!field.value.trim()) {
            valid = false;
            field.classList.add('is-invalid');
        } else {
            field.classList.remove('is-invalid');
        }
    });

    // Email validation
    const email = form.querySelector('input[type="email"]');
    if (email && email.value) {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(email.value)) {
            valid = false;
            email.classList.add('is-invalid');
        }
    }

    // Phone validation
    const phone = form.querySelector('input[type="tel"]');
    if (phone && phone.value) {
        const phoneRegex = /^[\+]?[\d\s\-\(\)]{8,20}$/;
        if (!phoneRegex.test(phone.value)) {
            valid = false;
            phone.classList.add('is-invalid');
        }
    }

    return valid;
}

// ===== FILE UPLOAD VALIDATION =====
function validateFileUpload(input) {
    if (!input.files || !input.files[0]) return true;
    const file = input.files[0];
    const allowedTypes = ['application/pdf', 'application/msword', 'application/vnd.openxmlformats-officedocument.wordprocessingml.document'];
    const maxSize = 5 * 1024 * 1024; // 5MB

    if (!allowedTypes.includes(file.type)) {
        alert('Please upload a PDF or Word document.');
        input.value = '';
        return false;
    }
    if (file.size > maxSize) {
        alert('File size must be less than 5MB.');
        input.value = '';
        return false;
    }
    return true;
}

// ===== TESTIMONIAL CAROUSEL =====
let currentSlide = 0;
function goToSlide(index) {
    const slides = document.querySelectorAll('.testimonial-slide');
    const dots = document.querySelectorAll('.carousel-dot');
    if (!slides.length) return;

    slides.forEach((slide, i) => {
        slide.style.display = i === index ? 'block' : 'none';
        slide.classList.toggle('active', i === index);
    });
    dots.forEach((dot, i) => {
        dot.classList.toggle('active', i === index);
    });
    currentSlide = index;
}

// Auto-rotate testimonials
setInterval(() => {
    const slides = document.querySelectorAll('.testimonial-slide');
    if (slides.length > 1) {
        currentSlide = (currentSlide + 1) % slides.length;
        goToSlide(currentSlide);
    }
}, 6000);

// ===== HERO CAROUSEL =====
let heroSlide = 0;
function nextHeroSlide() {
    const items = document.querySelectorAll('.hero-carousel-item');
    if (!items.length) return;
    items[heroSlide].classList.remove('active');
    heroSlide = (heroSlide + 1) % items.length;
    items[heroSlide].classList.add('active');
}

// ===== PARTICLES =====
function createParticles() {
    const container = document.getElementById('particles');
    if (!container) return;
    for (let i = 0; i < 30; i++) {
        const particle = document.createElement('div');
        particle.className = 'particle';
        const size = Math.random() * 6 + 2;
        particle.style.cssText = `width:${size}px;height:${size}px;left:${Math.random()*100}%;animation-duration:${Math.random()*15+10}s;animation-delay:${Math.random()*10}s;position:absolute;border-radius:50%;background:rgba(255,255,255,0.03);animation:floatUp linear infinite;`;
        container.appendChild(particle);
    }
}

// ===== MAPS =====
function initMaps() {
    const maps = document.querySelectorAll('.google-map');
    maps.forEach(map => {
        const lat = map.dataset.lat || '6.9271';
        const lng = map.dataset.lng || '79.8612';
        map.innerHTML = `<iframe src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3960!2d${lng}!3d${lat}!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zNsKwNTUnMzcuNiJOIDc5wrA1MSc0MC4zIkU!5e0!3m2!1sen!2slk!4v1" width="100%" height="100%" style="border:0;border-radius:16px;" allowfullscreen="" loading="lazy"></iframe>`;
    });
}

// ===== NAVBAR SEARCH =====
// Lightweight site index: title + keywords per page, no backend needed.
// Add a new page? Add one line here and it becomes searchable everywhere.
const SITE_PAGES = [
    { title: 'Home', url: 'index.html', keywords: 'home welcome gen-ardent immigration overview' },
    { title: 'About Us', url: 'about.html', keywords: 'about company history mission vision who we are' },
    { title: 'All Services', url: 'services.html', keywords: 'services offerings what we do' },
    { title: 'Canada Immigration', url: 'canada-immigration.html', keywords: 'canada immigration visa pr express entry pnp study work permit' },
    { title: 'Other Countries', url: 'other-countries.html', keywords: 'other countries australia uk usa europe immigration visa' },
    { title: 'Legal Services', url: 'legal-services.html', keywords: 'legal services lawyer documentation consultation' },
    { title: 'Success Stories', url: 'success-stories.html', keywords: 'success stories testimonials clients reviews case studies' },
    { title: 'Team', url: 'team.html', keywords: 'team staff consultants experts advisors people' },
    { title: 'News & Updates', url: 'news.html', keywords: 'news updates blog articles immigration policy changes' },
    { title: 'Contact', url: 'contact.html', keywords: 'contact us address phone email consultation book office' },
    { title: 'FAQ', url: 'faq.html', keywords: 'faq frequently asked questions help support answers' }
];

function searchSitePages(query) {
    const q = query.trim().toLowerCase();
    if (!q) return [];
    return SITE_PAGES
        .map(page => {
            const haystack = (page.title + ' ' + page.keywords).toLowerCase();
            let score = 0;
            if (page.title.toLowerCase().startsWith(q)) score += 3;
            else if (page.title.toLowerCase().includes(q)) score += 2;
            if (haystack.includes(q)) score += 1;
            return { page, score };
        })
        .filter(r => r.score > 0)
        .sort((a, b) => b.score - a.score)
        .map(r => r.page);
}

function renderNavSearchResults(container, query) {
    const results = searchSitePages(query);
    if (!query.trim()) {
        container.innerHTML = '';
        return;
    }
    if (!results.length) {
        container.innerHTML = '<div class="nav-search-no-results">No pages found</div>';
        return;
    }
    container.innerHTML = results.slice(0, 6).map(page =>
        `<a class="nav-search-result-item" href="${page.url}">${page.title}<small>${page.url}</small></a>`
    ).join('');
}

function toggleNavSearch(event) {
    if (event) event.stopPropagation();
    const wrapper = document.getElementById('navSearch');
    if (!wrapper) return;
    const isActive = wrapper.classList.toggle('active');
    if (isActive) {
        const input = document.getElementById('navSearchInput');
        // Wait for the dropdown's CSS transition to start before focusing
        // so mobile keyboards don't pop up mid-animation.
        setTimeout(() => input && input.focus(), 50);
    }
}

function closeNavSearch() {
    const wrapper = document.getElementById('navSearch');
    if (wrapper) wrapper.classList.remove('active');
}

function submitNavSearch(event) {
    event.preventDefault();
    const input = document.getElementById('navSearchInput');
    if (!input) return false;
    const results = searchSitePages(input.value);
    if (results.length) {
        window.location.href = results[0].url;
    }
    return false;
}

document.addEventListener('DOMContentLoaded', function () {
    const wrapper = document.getElementById('navSearch');
    const input = document.getElementById('navSearchInput');
    const results = document.getElementById('navSearchResults');
    if (!wrapper || !input || !results) return;

    input.addEventListener('input', () => renderNavSearchResults(results, input.value));

    // Click outside the search widget closes it.
    document.addEventListener('click', (e) => {
        if (!wrapper.contains(e.target)) closeNavSearch();
    });

    // Esc closes it and returns focus to the toggle button for accessibility.
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && wrapper.classList.contains('active')) {
            closeNavSearch();
            const toggle = document.getElementById('navSearchToggle');
            if (toggle) toggle.focus();
        }
    });
});

// Initialize everything
document.addEventListener('DOMContentLoaded', function() {
    createParticles();
    initMaps();

    // Hero carousel auto-rotate
    setInterval(nextHeroSlide, 5000);
});
