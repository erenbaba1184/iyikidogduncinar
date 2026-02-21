/* ===========================
   BIRTHDAY WEBSITE - SCRIPT
   Çınar için Truva Ekibi
   =========================== */

// ============================
// PRELOADER
// ============================
window.addEventListener('load', () => {
    setTimeout(() => {
        document.getElementById('preloader').classList.add('hidden');
    }, 1500);
});

// ============================
// STAR BACKGROUND
// ============================
class StarField {
    constructor(canvas) {
        this.canvas = canvas;
        this.ctx = canvas.getContext('2d');
        this.stars = [];
        this.numStars = 200;
        this.resize();
        this.init();
        this.animate();
        window.addEventListener('resize', () => this.resize());
    }

    resize() {
        this.canvas.width = window.innerWidth;
        this.canvas.height = window.innerHeight;
    }

    init() {
        this.stars = [];
        for (let i = 0; i < this.numStars; i++) {
            this.stars.push({
                x: Math.random() * this.canvas.width,
                y: Math.random() * this.canvas.height,
                size: Math.random() * 2 + 0.5,
                speed: Math.random() * 0.5 + 0.1,
                opacity: Math.random(),
                opacityDir: Math.random() > 0.5 ? 1 : -1,
                color: this.getStarColor()
            });
        }
    }

    getStarColor() {
        const colors = [
            'rgba(255, 215, 0, ',   // gold
            'rgba(255, 255, 255, ',  // white
            'rgba(78, 205, 196, ',   // teal
            'rgba(255, 107, 107, ',  // coral
            'rgba(167, 139, 250, ',  // purple
        ];
        return colors[Math.floor(Math.random() * colors.length)];
    }

    animate() {
        this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);

        this.stars.forEach(star => {
            star.opacity += star.opacityDir * 0.005;
            if (star.opacity >= 1) { star.opacity = 1; star.opacityDir = -1; }
            if (star.opacity <= 0.1) { star.opacity = 0.1; star.opacityDir = 1; }

            this.ctx.beginPath();
            this.ctx.arc(star.x, star.y, star.size, 0, Math.PI * 2);
            this.ctx.fillStyle = star.color + star.opacity + ')';
            this.ctx.fill();

            // subtle glow
            if (star.size > 1.5) {
                this.ctx.beginPath();
                this.ctx.arc(star.x, star.y, star.size * 3, 0, Math.PI * 2);
                this.ctx.fillStyle = star.color + (star.opacity * 0.1) + ')';
                this.ctx.fill();
            }
        });

        requestAnimationFrame(() => this.animate());
    }
}

// Init stars
const starsCanvas = document.getElementById('starsCanvas');
if (starsCanvas) new StarField(starsCanvas);

// ============================
// FLOATING PARTICLES
// ============================
function createParticles() {
    const container = document.getElementById('particles-container');
    if (!container) return;
    const colors = ['#FFD700', '#FF6B6B', '#4ECDC4', '#A78BFA', '#F472B6', '#60A5FA'];

    for (let i = 0; i < 30; i++) {
        const particle = document.createElement('div');
        particle.classList.add('particle');
        const size = Math.random() * 4 + 2;
        particle.style.width = size + 'px';
        particle.style.height = size + 'px';
        particle.style.left = Math.random() * 100 + '%';
        particle.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
        particle.style.animationDuration = (Math.random() * 15 + 10) + 's';
        particle.style.animationDelay = (Math.random() * 10) + 's';
        particle.style.opacity = Math.random() * 0.5 + 0.2;
        container.appendChild(particle);
    }
}
createParticles();

// ============================
// PASSWORD GATE
// ============================
const passwordInput = document.getElementById('password-input');
const passwordBtn = document.getElementById('password-btn');
const passwordError = document.getElementById('password-error');
const passwordGate = document.getElementById('password-gate');
const introSection = document.getElementById('intro-section');

const CORRECT_PASSWORD = 'truva';

function checkPassword() {
    const value = passwordInput.value.toLowerCase().trim();
    if (value === CORRECT_PASSWORD) {
        // Success
        passwordGate.classList.remove('active-section');
        passwordGate.classList.add('hidden-section');
        setTimeout(() => {
            introSection.classList.remove('hidden-section');
            introSection.classList.add('active-section');
            passwordGate.style.display = 'none';
        }, 800);
    } else if (value === '') {
        passwordError.textContent = 'Lütfen şifreyi gir!';
        passwordError.classList.add('shake');
        setTimeout(() => passwordError.classList.remove('shake'), 500);
    } else {
        passwordError.textContent = 'Yanlış şifre! Tekrar dene.';
        passwordError.classList.add('shake');
        passwordInput.value = '';
        setTimeout(() => passwordError.classList.remove('shake'), 500);
    }
}

passwordBtn.addEventListener('click', checkPassword);
passwordInput.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') checkPassword();
});

// ============================
// ENTER BUTTON -> MAIN CONTENT
// ============================
const enterBtn = document.getElementById('enter-btn');
const mainContent = document.getElementById('main-content');

enterBtn.addEventListener('click', () => {
    introSection.classList.remove('active-section');
    introSection.classList.add('hidden-section');

    setTimeout(() => {
        introSection.style.display = 'none';
        mainContent.classList.remove('hidden-main');
        mainContent.classList.add('visible-main');

        // Show music player & fireworks button
        document.getElementById('music-player').classList.add('visible');
        document.getElementById('fireworks-btn').classList.add('visible');

        // Auto-play Caliente music
        startMusic();

        // Init scroll reveals
        initScrollReveal();

        // Animate stat counters
        animateCounters();

        // Start countdown
        startCountdown();

        // Trigger confetti
        triggerConfetti();
    }, 800);
});

// ============================
// SCROLL REVEAL
// ============================
function initScrollReveal() {
    const revealElements = document.querySelectorAll('.section-header, .story-card, .timeline-item, .wish-card, .countdown-card, .letter-container, .truva-emblem-large');

    revealElements.forEach((el, i) => {
        el.classList.add('reveal');
        el.style.transitionDelay = (i % 4) * 0.1 + 's';
    });

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('revealed');
            }
        });
    }, {
        threshold: 0.15,
        rootMargin: '0px 0px -50px 0px'
    });

    document.querySelectorAll('.reveal, .reveal-left, .reveal-right').forEach(el => {
        observer.observe(el);
    });
}

// ============================
// COUNTER ANIMATION
// ============================
function animateCounters() {
    const counters = document.querySelectorAll('.stat-number[data-count]');

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const target = parseInt(entry.target.getAttribute('data-count'));
                animateCounter(entry.target, target);
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.5 });

    counters.forEach(counter => observer.observe(counter));
}

function animateCounter(element, target) {
    let current = 0;
    const duration = 2000;
    const step = target / (duration / 16);

    const timer = setInterval(() => {
        current += step;
        if (current >= target) {
            current = target;
            clearInterval(timer);
            // Add "+" sign if large number
            if (target >= 100) {
                element.textContent = target.toLocaleString() + '+';
            } else {
                element.textContent = target;
            }
        } else {
            element.textContent = Math.floor(current);
        }
    }, 16);
}

// ============================
// COUNTDOWN TIMER
// ============================
function startCountdown() {
    // Count from start of today
    const now = new Date();
    const startOfDay = new Date(now.getFullYear(), now.getMonth(), now.getDate());

    function update() {
        const current = new Date();
        const diff = current - startOfDay;

        const hours = Math.floor(diff / (1000 * 60 * 60));
        const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
        const seconds = Math.floor((diff % (1000 * 60)) / 1000);

        document.getElementById('cd-hours').textContent = String(hours).padStart(2, '0');
        document.getElementById('cd-minutes').textContent = String(minutes).padStart(2, '0');
        document.getElementById('cd-seconds').textContent = String(seconds).padStart(2, '0');
    }

    update();
    setInterval(update, 1000);
}

// ============================
// LETTER ENVELOPE
// ============================
const envelope = document.getElementById('envelope');
const letterPaper = document.getElementById('letter-paper');

envelope.addEventListener('click', () => {
    envelope.classList.add('opened');
    setTimeout(() => {
        envelope.style.display = 'none';
        letterPaper.classList.add('visible');
    }, 600);
});

// ============================
// CONFETTI SYSTEM
// ============================
class ConfettiSystem {
    constructor(canvas) {
        this.canvas = canvas;
        this.ctx = canvas.getContext('2d');
        this.confetti = [];
        this.running = false;
        this.resize();
        window.addEventListener('resize', () => this.resize());
    }

    resize() {
        this.canvas.width = window.innerWidth;
        this.canvas.height = window.innerHeight;
    }

    spawn(count = 150) {
        const colors = ['#FFD700', '#FF6B6B', '#4ECDC4', '#A78BFA', '#F472B6', '#60A5FA', '#FFA500', '#FF6347'];
        for (let i = 0; i < count; i++) {
            this.confetti.push({
                x: Math.random() * this.canvas.width,
                y: -20 - Math.random() * 200,
                size: Math.random() * 8 + 3,
                color: colors[Math.floor(Math.random() * colors.length)],
                speedX: (Math.random() - 0.5) * 4,
                speedY: Math.random() * 5 + 2,
                rotation: Math.random() * 360,
                rotSpeed: (Math.random() - 0.5) * 10,
                shape: Math.floor(Math.random() * 3), // 0: circle, 1: rect, 2: star
                opacity: 1,
                gravity: 0.05 + Math.random() * 0.05
            });
        }
        if (!this.running) {
            this.running = true;
            this.animate();
        }
    }

    animate() {
        this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);

        this.confetti = this.confetti.filter(c => c.opacity > 0 && c.y < this.canvas.height + 50);

        this.confetti.forEach(c => {
            c.y += c.speedY;
            c.x += c.speedX;
            c.rotation += c.rotSpeed;
            c.speedY += c.gravity;
            c.speedX *= 0.99;

            if (c.y > this.canvas.height * 0.8) {
                c.opacity -= 0.02;
            }

            this.ctx.save();
            this.ctx.translate(c.x, c.y);
            this.ctx.rotate((c.rotation * Math.PI) / 180);
            this.ctx.globalAlpha = c.opacity;

            if (c.shape === 0) {
                this.ctx.beginPath();
                this.ctx.arc(0, 0, c.size / 2, 0, Math.PI * 2);
                this.ctx.fillStyle = c.color;
                this.ctx.fill();
            } else if (c.shape === 1) {
                this.ctx.fillStyle = c.color;
                this.ctx.fillRect(-c.size / 2, -c.size / 4, c.size, c.size / 2);
            } else {
                this.drawStar(0, 0, 5, c.size / 2, c.size / 4, c.color);
            }

            this.ctx.restore();
        });

        if (this.confetti.length > 0) {
            requestAnimationFrame(() => this.animate());
        } else {
            this.running = false;
        }
    }

    drawStar(cx, cy, spikes, outerRadius, innerRadius, color) {
        let rot = Math.PI / 2 * 3;
        let step = Math.PI / spikes;
        this.ctx.beginPath();
        this.ctx.moveTo(cx, cy - outerRadius);
        for (let i = 0; i < spikes; i++) {
            this.ctx.lineTo(cx + Math.cos(rot) * outerRadius, cy + Math.sin(rot) * outerRadius);
            rot += step;
            this.ctx.lineTo(cx + Math.cos(rot) * innerRadius, cy + Math.sin(rot) * innerRadius);
            rot += step;
        }
        this.ctx.lineTo(cx, cy - outerRadius);
        this.ctx.closePath();
        this.ctx.fillStyle = color;
        this.ctx.fill();
    }
}

const confettiCanvas = document.getElementById('confettiCanvas');
const confettiSystem = new ConfettiSystem(confettiCanvas);

function triggerConfetti() {
    confettiSystem.spawn(200);
    setTimeout(() => confettiSystem.spawn(100), 500);
    setTimeout(() => confettiSystem.spawn(80), 1200);
}

// ============================
// FIREWORKS SYSTEM
// ============================
class FireworksSystem {
    constructor(canvas) {
        this.canvas = canvas;
        this.ctx = canvas.getContext('2d');
        this.particles = [];
        this.rockets = [];
        this.running = false;
        this.resize();
        window.addEventListener('resize', () => this.resize());
    }

    resize() {
        this.canvas.width = window.innerWidth;
        this.canvas.height = window.innerHeight;
    }

    launch() {
        const colors = ['#FFD700', '#FF6B6B', '#4ECDC4', '#A78BFA', '#F472B6', '#60A5FA'];
        const x = Math.random() * this.canvas.width * 0.6 + this.canvas.width * 0.2;
        const targetY = Math.random() * this.canvas.height * 0.3 + this.canvas.height * 0.1;

        this.rockets.push({
            x: x,
            y: this.canvas.height,
            targetY: targetY,
            speed: 8 + Math.random() * 4,
            color: colors[Math.floor(Math.random() * colors.length)],
            trail: []
        });

        if (!this.running) {
            this.running = true;
            this.animate();
        }
    }

    explode(rocket) {
        const count = 60 + Math.random() * 40;
        for (let i = 0; i < count; i++) {
            const angle = (i / count) * Math.PI * 2;
            const speed = 2 + Math.random() * 4;
            this.particles.push({
                x: rocket.x,
                y: rocket.y,
                speedX: Math.cos(angle) * speed,
                speedY: Math.sin(angle) * speed,
                color: rocket.color,
                size: Math.random() * 3 + 1,
                opacity: 1,
                decay: 0.01 + Math.random() * 0.015,
                gravity: 0.03
            });
        }
    }

    animate() {
        this.ctx.fillStyle = 'rgba(10, 10, 20, 0.15)';
        this.ctx.fillRect(0, 0, this.canvas.width, this.canvas.height);

        // Rockets
        this.rockets = this.rockets.filter(r => {
            r.y -= r.speed;
            r.trail.push({ x: r.x, y: r.y, opacity: 1 });
            if (r.trail.length > 10) r.trail.shift();

            // Draw trail
            r.trail.forEach((t, i) => {
                t.opacity -= 0.1;
                this.ctx.beginPath();
                this.ctx.arc(t.x, t.y, 2, 0, Math.PI * 2);
                this.ctx.fillStyle = `rgba(255, 215, 0, ${Math.max(0, t.opacity)})`;
                this.ctx.fill();
            });

            // Draw rocket
            this.ctx.beginPath();
            this.ctx.arc(r.x, r.y, 3, 0, Math.PI * 2);
            this.ctx.fillStyle = r.color;
            this.ctx.fill();

            if (r.y <= r.targetY) {
                this.explode(r);
                return false;
            }
            return true;
        });

        // Particles
        this.particles = this.particles.filter(p => {
            p.x += p.speedX;
            p.y += p.speedY;
            p.speedY += p.gravity;
            p.speedX *= 0.98;
            p.opacity -= p.decay;

            this.ctx.beginPath();
            this.ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
            this.ctx.fillStyle = p.color;
            this.ctx.globalAlpha = Math.max(0, p.opacity);
            this.ctx.fill();
            this.ctx.globalAlpha = 1;

            return p.opacity > 0;
        });

        if (this.rockets.length > 0 || this.particles.length > 0) {
            requestAnimationFrame(() => this.animate());
        } else {
            this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
            this.running = false;
        }
    }
}

const fireworksCanvas = document.getElementById('fireworksCanvas');
const fireworksSystem = new FireworksSystem(fireworksCanvas);

// Fireworks button
const fireworksBtn = document.getElementById('fireworks-btn');
fireworksBtn.addEventListener('click', () => {
    for (let i = 0; i < 5; i++) {
        setTimeout(() => fireworksSystem.launch(), i * 300);
    }
    // Also trigger confetti
    setTimeout(() => confettiSystem.spawn(80), 500);
});

// ============================
// MUSIC PLAYER (Caliente - INNA)
// ============================
const bgMusic = new Audio('INNA - Caliente  Official Music Video.mp3');
bgMusic.loop = true;
bgMusic.volume = 0.5;

const musicToggle = document.getElementById('music-toggle');
const musicVisualizer = document.querySelector('.music-visualizer');
const musicIconOn = document.querySelector('.music-icon-on');
const musicIconOff = document.querySelector('.music-icon-off');

let isMusicPlaying = false;

function startMusic() {
    bgMusic.play().then(() => {
        isMusicPlaying = true;
        musicVisualizer.classList.add('playing');
        musicIconOn.style.display = 'none';
        musicIconOff.style.display = 'block';
    }).catch(err => {
        console.log('Autoplay blocked, user interaction needed:', err);
    });
}

function stopMusic() {
    bgMusic.pause();
    isMusicPlaying = false;
    musicVisualizer.classList.remove('playing');
    musicIconOn.style.display = 'block';
    musicIconOff.style.display = 'none';
}

musicToggle.addEventListener('click', () => {
    if (!isMusicPlaying) {
        startMusic();
    } else {
        stopMusic();
    }
});

// ============================
// SMOOTH PARALLAX ON SCROLL
// ============================
window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;

    // Hero parallax
    const heroBg = document.querySelector('.hero-bg-gradient');
    if (heroBg) {
        heroBg.style.transform = `translateY(${scrolled * 0.3}px)`;
    }

    // Cake parallax
    const cake = document.querySelector('.hero-cake-container');
    if (cake) {
        cake.style.transform = `translateY(${Math.sin(scrolled * 0.01) * 15}px)`;
    }
});

// ============================
// CURSOR GLOW TRAIL (Desktop)
// ============================
if (window.matchMedia('(min-width: 768px)').matches) {
    document.addEventListener('mousemove', (e) => {
        const glow = document.createElement('div');
        glow.style.cssText = `
            position: fixed;
            pointer-events: none;
            z-index: 9998;
            width: 8px;
            height: 8px;
            border-radius: 50%;
            background: radial-gradient(circle, rgba(255, 215, 0, 0.4), transparent);
            left: ${e.clientX - 4}px;
            top: ${e.clientY - 4}px;
            transition: all 0.6s ease;
        `;
        document.body.appendChild(glow);

        setTimeout(() => {
            glow.style.transform = 'scale(3)';
            glow.style.opacity = '0';
        }, 10);

        setTimeout(() => glow.remove(), 600);
    });
}

// ============================
// EASTER EGG: Konami Code
// ============================
let konamiSequence = [];
const konamiCode = ['ArrowUp', 'ArrowUp', 'ArrowDown', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'ArrowLeft', 'ArrowRight', 'b', 'a'];

document.addEventListener('keydown', (e) => {
    konamiSequence.push(e.key);
    if (konamiSequence.length > konamiCode.length) {
        konamiSequence.shift();
    }
    if (JSON.stringify(konamiSequence) === JSON.stringify(konamiCode)) {
        // Trigger mega fireworks & confetti!
        for (let i = 0; i < 15; i++) {
            setTimeout(() => fireworksSystem.launch(), i * 200);
        }
        confettiSystem.spawn(500);
        konamiSequence = [];
    }
});

// ============================
// Confetti on hero section (periodic)
// ============================
function periodicConfetti() {
    if (mainContent.classList.contains('visible-main')) {
        confettiSystem.spawn(20);
    }
    setTimeout(periodicConfetti, 8000 + Math.random() * 5000);
}
setTimeout(periodicConfetti, 10000);

// ============================
// Typing Effect for Hero Description
// ============================
function typeWriter(element, text, speed = 30) {
    let i = 0;
    element.textContent = '';
    function type() {
        if (i < text.length) {
            element.textContent += text.charAt(i);
            i++;
            setTimeout(type, speed);
        }
    }
    type();
}

// ============================
// Random Birthday Emoji Rain
// ============================
function emojiRain() {
    const emojis = ['🎂', '🎉', '🎈', '🎊', '🥳', '✨', '💫', '⭐', '🌟', '🎁', '❤️'];
    const emoji = document.createElement('div');
    emoji.textContent = emojis[Math.floor(Math.random() * emojis.length)];
    emoji.style.cssText = `
        position: fixed;
        top: -30px;
        left: ${Math.random() * 100}%;
        font-size: ${Math.random() * 20 + 16}px;
        z-index: 9997;
        pointer-events: none;
        animation: emojiDrop ${Math.random() * 3 + 3}s linear forwards;
    `;

    // Add keyframe animation dynamically
    if (!document.getElementById('emoji-style')) {
        const style = document.createElement('style');
        style.id = 'emoji-style';
        style.textContent = `
            @keyframes emojiDrop {
                0% { transform: translateY(0) rotate(0deg); opacity: 1; }
                80% { opacity: 1; }
                100% { transform: translateY(100vh) rotate(720deg); opacity: 0; }
            }
        `;
        document.head.appendChild(style);
    }

    document.body.appendChild(emoji);
    setTimeout(() => emoji.remove(), 6000);
}

// Start emoji rain when main content is visible
function startEmojiRain() {
    if (mainContent.classList.contains('visible-main')) {
        emojiRain();
    }
    setTimeout(startEmojiRain, 3000 + Math.random() * 4000);
}
setTimeout(startEmojiRain, 5000);

console.log('%c🎂 İyi Ki Doğdun Çınar! - Truva Ekibi ❤️', 'color: #FFD700; font-size: 20px; font-weight: bold;');
