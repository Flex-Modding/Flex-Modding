// Navigation active link
document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', function() {
        document.querySelectorAll('.nav-link').forEach(l => l.classList.remove('active'));
        this.classList.add('active');
    });
});

// Scroll to top button
const scrollToTopBtn = document.getElementById('scrollToTop');

window.addEventListener('scroll', () => {
    if (window.pageYOffset > 300) {
        scrollToTopBtn.classList.add('show');
    } else {
        scrollToTopBtn.classList.remove('show');
    }
});

scrollToTopBtn.addEventListener('click', () => {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
});

// Search functionality
document.querySelector('.search-input').addEventListener('focus', function() {
    this.style.borderColor = 'var(--primary-color)';
});

document.querySelector('.search-input').addEventListener('blur', function() {
    this.style.borderColor = 'rgba(0, 212, 255, 0.3)';
});

// Filter functionality
document.querySelectorAll('.filter-select').forEach(select => {
    select.addEventListener('change', function() {
        console.log('Filter changed:', this.value);
        // Add your filter logic here
    });
});

// Download button functionality
document.querySelectorAll('.btn-download').forEach(btn => {
    btn.addEventListener('click', function(e) {
        e.preventDefault();
        const modName = this.closest('.mod-card').querySelector('.mod-content h3').textContent;
        showDownloadModal(modName);
    });
});

// Search button functionality
document.querySelector('.btn-search-main').addEventListener('click', function() {
    const searchTerm = document.querySelector('.search-input').value;
    if (searchTerm.trim() !== '') {
        console.log('Searching for:', searchTerm);
        // Add your search logic here
    }
});

// Primary button functionality
document.querySelector('.btn-primary').addEventListener('click', function() {
    document.querySelector('#mods').scrollIntoView({ behavior: 'smooth' });
});

// Game card click functionality
document.querySelectorAll('.game-card').forEach(card => {
    card.addEventListener('click', function() {
        const gameName = this.querySelector('h3').textContent;
        console.log('Exploring:', gameName);
        // Add your game exploration logic here
    });
});

// Category card click functionality
document.querySelectorAll('.category-card').forEach(card => {
    card.addEventListener('click', function() {
        const categoryName = this.querySelector('h3').textContent;
        console.log('Filtering by category:', categoryName);
        // Add your category filter logic here
    });
});

// Tool card click functionality
document.querySelectorAll('.tool-card').forEach(card => {
    card.addEventListener('click', function(e) {
        e.preventDefault();
        const toolName = this.querySelector('h4').textContent;
        console.log('Downloading tool:', toolName);
        // Add your tool download logic here
    });
});

// Modal for download
function showDownloadModal(modName) {
    alert(`${modName} dosyası indiriliyor...`);
    // You can create a more sophisticated modal here
}

// Smooth scroll for navigation links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        const href = this.getAttribute('href');
        if (href !== '#' && document.querySelector(href)) {
            e.preventDefault();
            document.querySelector(href).scrollIntoView({
                behavior: 'smooth'
            });
        }
    });
});

// Add animation on scroll
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver(function(entries) {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Observe all cards
document.querySelectorAll('.mod-card, .game-card, .guide-card, .category-card, .contact-info').forEach(card => {
    card.style.opacity = '0';
    card.style.transform = 'translateY(20px)';
    card.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer.observe(card);
});

// Mobile menu toggle
const menuToggle = document.querySelector('.nav-menu');
if (window.innerWidth <= 768) {
    // Add mobile menu functionality if needed
}

// Rating system (simulated)
function addRatingFunctionality() {
    document.querySelectorAll('.mod-rating').forEach(rating => {
        rating.style.cursor = 'pointer';
        rating.addEventListener('click', function(e) {
            e.stopPropagation();
            console.log('Rating clicked');
        });
    });
}

addRatingFunctionality();

// Search input with suggestions (simulated)
const searchInput = document.querySelector('.search-input');
searchInput.addEventListener('input', function() {
    const value = this.value.toLowerCase();
    if (value.length > 2) {
        // You can add autocomplete suggestions here
        console.log('Searching:', value);
    }
});

// Badge animations
function animateBadges() {
    document.querySelectorAll('.mod-badge').forEach((badge, index) => {
        badge.style.animation = `fadeInDown 0.5s ease ${index * 0.1}s forwards`;
    });
}

// Add CSS animation for badges
const style = document.createElement('style');
style.textContent = `
    @keyframes fadeInDown {
        from {
            opacity: 0;
            transform: translateY(-10px);
        }
        to {
            opacity: 1;
            transform: translateY(0);
        }
    }
    
    @keyframes slideIn {
        from {
            opacity: 0;
            transform: translateX(-20px);
        }
        to {
            opacity: 1;
            transform: translateX(0);
        }
    }
`;
document.head.appendChild(style);

animateBadges();

// Filter mods based on game selection
function filterModsByGame(gameName) {
    const modCards = document.querySelectorAll('.mod-card');
    modCards.forEach(card => {
        const gameText = card.querySelector('.mod-game').textContent;
        if (gameText.includes(gameName) || gameName === 'Tüm Oyunlar') {
            card.style.display = 'block';
        } else {
            card.style.display = 'none';
        }
    });
}

// Filter by category
function filterModsByCategory(categoryName) {
    console.log('Filtering by:', categoryName);
    // Implement category filtering logic
}

// Download statistics update (simulated)
function updateDownloadStats() {
    const stats = document.querySelectorAll('.mod-stats span');
    stats.forEach(stat => {
        stat.style.animation = 'slideIn 0.5s ease forwards';
    });
}

updateDownloadStats();

// Version compatibility checker
function checkVersionCompatibility(modVersion) {
    console.log('Checking compatibility for version:', modVersion);
    // Add version checking logic
}

// Keyboard shortcuts
document.addEventListener('keydown', function(e) {
    // Ctrl/Cmd + K for search
    if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
        e.preventDefault();
        document.querySelector('.search-input').focus();
    }
    // ESC to close modals (if any)
    if (e.key === 'Escape') {
        console.log('Close modals');
    }
});

// Initialize
document.addEventListener('DOMContentLoaded', function() {
    console.log('ModHub loaded successfully');
    
    // Set up all event listeners
    setupEventListeners();
});

function setupEventListeners() {
    // Additional setup can go here
    console.log('Event listeners set up');
}

// Prevent spam downloads
let lastDownloadTime = 0;
function throttleDownload() {
    const now = Date.now();
    if (now - lastDownloadTime < 1000) {
        return false;
    }
    lastDownloadTime = now;
    return true;
}

// Update mod card on hover
document.querySelectorAll('.mod-card').forEach(card => {
    card.addEventListener('mouseenter', function() {
        const img = this.querySelector('.mod-image img');
        img.style.filter = 'brightness(0.8)';
    });
    
    card.addEventListener('mouseleave', function() {
        const img = this.querySelector('.mod-image img');
        img.style.filter = 'brightness(1)';
    });
});

// Number formatter for statistics
function formatNumber(num) {
    if (num >= 1000000) {
        return (num / 1000000).toFixed(1) + 'M';
    }
    if (num >= 1000) {
        return (num / 1000).toFixed(1) + 'K';
    }
    return num;
}

// Random mod suggestion
function getRandomMod() {
    const modCards = document.querySelectorAll('.mod-card');
    const randomCard = modCards[Math.floor(Math.random() * modCards.length)];
    return randomCard.querySelector('.mod-content h3').textContent;
}

// Performance optimization - lazy loading
if ('IntersectionObserver' in window) {
    const images = document.querySelectorAll('img');
    const imageObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.src = entry.target.dataset.src || entry.target.src;
                observer.unobserve(entry.target);
            }
        });
    });
    images.forEach(img => imageObserver.observe(img));
}

// Console greetings
console.log('%cWelcome to ModHub!', 'color: #00d4ff; font-size: 24px; font-weight: bold;');
console.log('%cVersion: 1.0.0', 'color: #00d4ff; font-size: 12px;');
console.log('%cFor support, visit: info@modhub.com', 'color: #a0a9c0;');
