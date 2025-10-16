// Islamic Uplift Messages Array
const islamicMessages = [
    "Allah is with those who are patient 🤲",
    "Verily, with hardship comes ease 🌙",
    "Put your trust in Allah - He loves those who trust in Him 💚",
    "The best among you are those with the best character ✨",
    "Allah does not burden a soul beyond that it can bear 🕋",
    "Seek knowledge from the cradle to the grave 📖",
    "Smiling in the face of your brother is charity 😊",
    "Allah is beautiful and He loves beauty 🌸",
    "The strong believer is better than the weak believer 💪",
    "Patience is a pillar of faith 🏛️",
    "Your Lord has not forsaken you, nor does He hate you 💫",
    "Indeed, prayer prohibits immorality and wrongdoing 🙏",
    "Be kind, for whenever kindness becomes part of something, it beautifies it 💝",
    "The world is the believer's prison and the unbeliever's paradise 🌍",
    "Allah is the best of planners 🤲",
    "Speak good words or remain silent 🗣️",
    "The example of a believer is like a fresh tender plant 🌱",
    "Allah loves those who do good 🥰",
    "Remember Me and I will remember you 💭",
    "And We have certainly created man in the best of stature 🌟"
];

// DOM Elements
const upliftButton = document.getElementById('upliftButton');
const upliftMessage = document.getElementById('upliftMessage');

// Uplift Button Functionality
upliftButton.addEventListener('click', function() {
    // Get random message
    const randomIndex = Math.floor(Math.random() * islamicMessages.length);
    const randomMessage = islamicMessages[randomIndex];
    
    // Add fade effect
    upliftMessage.style.opacity = '0';
    
    setTimeout(() => {
        upliftMessage.textContent = randomMessage;
        upliftMessage.style.opacity = '1';
        
        // Add celebration effect
        this.style.animation = 'celebrate 0.5s ease';
        setTimeout(() => {
            this.style.animation = '';
        }, 500);
        
    }, 300);
});

// Add celebration animation to CSS
const style = document.createElement('style');
style.textContent = `
    @keyframes celebrate {
        0% { transform: scale(1); }
        50% { transform: scale(1.1); }
        100% { transform: scale(1); }
    }
`;
document.head.appendChild(style);

// Smooth scrolling for navigation
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        document.querySelector(this.getAttribute('href')).scrollIntoView({
            behavior: 'smooth'
        });
    });
});

// Scroll reveal animation
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Observe all sections for scroll animation
document.querySelectorAll('section').forEach(section => {
    section.style.opacity = '0';
    section.style.transform = 'translateY(20px)';
    section.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer.observe(section);
});

// Add Islamic geometric patterns
function createIslamicPatterns() {
    const patterns = ['🌙', '⭐', '🕌', '🤲', '📿', '💚'];
    const hero = document.querySelector('.hero');
    
    for (let i = 0; i < 15; i++) {
        const pattern = document.createElement('div');
        pattern.innerHTML = patterns[Math.floor(Math.random() * patterns.length)];
        pattern.style.position = 'absolute';
        pattern.style.fontSize = (Math.random() * 15 + 10) + 'px';
        pattern.style.left = Math.random() * 100 + 'vw';
        pattern.style.top = Math.random() * 100 + 'vh';
        pattern.style.opacity = '0.3';
        pattern.style.animation = `float ${Math.random() * 8 + 6}s infinite ease-in-out`;
        pattern.style.animationDelay = Math.random() * 4 + 's';
        pattern.style.zIndex = '1';
        hero.appendChild(pattern);
    }
}

// Initialize patterns when page loads
window.addEventListener('load', createIslamicPatterns);

// Add Bismillah on load
window.addEventListener('load', function() {
    const bismillah = document.createElement('div');
    bismillah.innerHTML = '﷽';
    bismillah.style.cssText = `
        position: fixed;
        top: 50%;
        right: 20px;
        transform: translateY(-50%);
        font-size: 2rem;
        color: var(--islamic-green);
        opacity: 0.1;
        z-index: 9999;
        font-family: 'Amiri', serif;
    `;
    document.body.appendChild(bismillah);
});