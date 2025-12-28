// ========================================
// Configuration
// ========================================
const CONFIG = {
    eventDate: new Date('2025-01-25T08:00:00'),
    groomName: 'Putra',
    brideName: 'Putri',
    location: 'Grand Ballroom Hotel Indonesia Kempinski',
    groomParents: 'Bapak Ahmad & Ibu Siti',
    brideParents: 'Bapak Budi & Ibu Rina',
    storageKey: 'wedding-wishes'
};

// ========================================
// DOM Elements
// ========================================
const elements = {
    openInvitation: document.getElementById('openInvitation'),
    musicToggle: document.getElementById('musicToggle'),
    bgMusic: document.getElementById('bgMusic'),
    countdown: {
        days: document.getElementById('days'),
        hours: document.getElementById('hours'),
        minutes: document.getElementById('minutes'),
        seconds: document.getElementById('seconds')
    },
    wishForm: document.getElementById('wishForm'),
    wishesList: document.getElementById('wishesList'),
    noWishes: document.getElementById('noWishes'),
    shareWhatsApp: document.getElementById('shareWhatsApp')
};

// ========================================
// State
// ========================================
let isMusicPlaying = false;
let wishes = [];

// ========================================
// Countdown Timer
// ========================================
function updateCountdown() {
    const now = new Date().getTime();
    const distance = CONFIG.eventDate.getTime() - now;

    if (distance < 0) {
        // Event has passed
        elements.countdown.days.textContent = '00';
        elements.countdown.hours.textContent = '00';
        elements.countdown.minutes.textContent = '00';
        elements.countdown.seconds.textContent = '00';
        return;
    }

    const days = Math.floor(distance / (1000 * 60 * 60 * 24));
    const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((distance % (1000 * 60)) / 1000);

    elements.countdown.days.textContent = String(days).padStart(2, '0');
    elements.countdown.hours.textContent = String(hours).padStart(2, '0');
    elements.countdown.minutes.textContent = String(minutes).padStart(2, '0');
    elements.countdown.seconds.textContent = String(seconds).padStart(2, '0');
}

// Initialize countdown
function initCountdown() {
    updateCountdown();
    setInterval(updateCountdown, 1000);
}

// ========================================
// Music Control
// ========================================
function toggleMusic() {
    if (isMusicPlaying) {
        elements.bgMusic.pause();
        isMusicPlaying = false;
        elements.musicToggle.innerHTML = `
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                <path d="M9 18V5l12-2v13"></path>
                <circle cx="6" cy="18" r="3"></circle>
                <circle cx="18" cy="16" r="3"></circle>
            </svg>
        `;
    } else {
        elements.bgMusic.play().then(() => {
            isMusicPlaying = true;
            elements.musicToggle.innerHTML = `
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                    <line x1="18" y1="6" x2="6" y2="18"></line>
                    <line x1="6" y1="6" x2="18" y2="18"></line>
                </svg>
            `;
        }).catch(error => {
            console.log('Audio autoplay prevented:', error);
            // Try to play on user interaction
            alert('Klik tombol musik untuk memulai');
        });
    }
}

function initMusicControl() {
    elements.musicToggle.addEventListener('click', toggleMusic);
}

// ========================================
// Open Invitation
// ========================================
function openInvitation() {
    // Play music
    if (!isMusicPlaying) {
        elements.bgMusic.play().then(() => {
            isMusicPlaying = true;
            elements.musicToggle.innerHTML = `
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                    <line x1="18" y1="6" x2="6" y2="18"></line>
                    <line x1="6" y1="6" x2="18" y2="18"></line>
                </svg>
            `;
        }).catch(error => {
            console.log('Audio autoplay prevented:', error);
        });
    }

    // Scroll to countdown section
    const countdownSection = document.getElementById('countdown');
    if (countdownSection) {
        countdownSection.scrollIntoView({ behavior: 'smooth' });
    }
}

function initOpenInvitation() {
    elements.openInvitation.addEventListener('click', openInvitation);
}

// ========================================
// Wishes (Local Storage)
// ========================================
function saveWish(name, message) {
    const wish = {
        id: Date.now(),
        name: name.trim(),
        message: message.trim(),
        date: new Date().toISOString()
    };

    wishes.unshift(wish); // Add to beginning
    localStorage.setItem(CONFIG.storageKey, JSON.stringify(wishes));
    return wish;
}

function loadWishes() {
    const stored = localStorage.getItem(CONFIG.storageKey);
    if (stored) {
        wishes = JSON.parse(stored);
    }
}

function formatDate(dateString) {
    const date = new Date(dateString);
    const options = { day: 'numeric', month: 'long', year: 'numeric' };
    return date.toLocaleDateString('id-ID', options);
}

function renderWish(wish) {
    const wishElement = document.createElement('div');
    wishElement.className = 'wish-item';
    wishElement.innerHTML = `
        <div class="wish-header">
            <span class="wish-name">${escapeHtml(wish.name)}</span>
            <span class="wish-date">${formatDate(wish.date)}</span>
        </div>
        <p class="wish-message">${escapeHtml(wish.message)}</p>
    `;
    return wishElement;
}

function renderWishes() {
    elements.wishesList.innerHTML = '';

    if (wishes.length === 0) {
        elements.noWishes.style.display = 'block';
        return;
    }

    elements.noWishes.style.display = 'none';
    wishes.forEach(wish => {
        elements.wishesList.appendChild(renderWish(wish));
    });
}

function handleWishSubmit(e) {
    e.preventDefault();

    const name = elements.wishForm.querySelector('#name').value;
    const message = elements.wishForm.querySelector('#message').value;

    if (!name.trim() || !message.trim()) {
        alert('Mohon lengkapi semua field');
        return;
    }

    // Save wish
    saveWish(name, message);

    // Clear form
    elements.wishForm.reset();

    // Re-render wishes
    renderWishes();

    // Show success message
    alert('Terima kasih! Ucapan Anda telah terkirim.');
}

function escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
}

function initWishes() {
    loadWishes();
    renderWishes();
    elements.wishForm.addEventListener('submit', handleWishSubmit);
}

// ========================================
// Share to WhatsApp
// ========================================
function shareToWhatsApp() {
    const text = `Kami mengundang Anda untuk menghadiri pernikahan ${CONFIG.groomName} & ${CONFIG.brideName}!\n\nTanggal: 25 Januari 2025\nLokasi: ${CONFIG.location}\n\nMohon doa restu dan kehadiran Anda.`;
    const url = `https://wa.me/?text=${encodeURIComponent(text)}`;
    window.open(url, '_blank');
}

function initShare() {
    elements.shareWhatsApp.addEventListener('click', shareToWhatsApp);
}

// ========================================
// Smooth Scrolling for Anchor Links
// ========================================
function initSmoothScroll() {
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
}

// ========================================
// Intersection Observer for Animations
// ========================================
function initScrollAnimations() {
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.1
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);

    // Observe all sections
    document.querySelectorAll('.section').forEach(section => {
        section.style.opacity = '0';
        section.style.transform = 'translateY(30px)';
        section.style.transition = 'opacity 0.6s ease-out, transform 0.6s ease-out';
        observer.observe(section);
    });
}

// ========================================
// Initialize Everything
// ========================================
function init() {
    // Initialize all features
    initCountdown();
    initMusicControl();
    initOpenInvitation();
    initWishes();
    initShare();
    initSmoothScroll();
    initScrollAnimations();

    console.log('🎉 Wedding Invitation initialized!');
}

// Run when DOM is ready
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
} else {
    init();
}

// ========================================
// Handle page visibility for audio
// ========================================
document.addEventListener('visibilitychange', () => {
    if (document.hidden) {
        // Page is hidden, pause audio
        if (isMusicPlaying) {
            elements.bgMusic.pause();
        }
    } else {
        // Page is visible, resume if was playing
        if (isMusicPlaying) {
            elements.bgMusic.play().catch(error => {
                console.log('Resume play failed:', error);
                isMusicPlaying = false;
            });
        }
    }
});

// ========================================
// Error handling for audio
// ========================================
elements.bgMusic.addEventListener('error', () => {
    console.log('Audio file not found or cannot be loaded');
    elements.musicToggle.style.display = 'none';
});

elements.bgMusic.addEventListener('ended', () => {
    // Loop audio
    elements.bgMusic.currentTime = 0;
    elements.bgMusic.play();
});
