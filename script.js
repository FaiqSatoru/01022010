// 1. Inisialisasi AOS
AOS.init({ duration: 1200, once: false });

// 2. Musik
function playMusic() {
    const music = document.getElementById('bgMusic');
    music.play().catch(() => console.log("Perlu interaksi user"));
    document.getElementById('slide2').scrollIntoView({ behavior: 'smooth' });
}

// 3. Floating Ornaments
const container = document.getElementById('particles-container');
const symbols = ['❤️', '✨', '🌸', '💖', '⭐'];

for (let i = 0; i < 45; i++) {
    const particle = document.createElement('div');
    particle.innerHTML = symbols[Math.floor(Math.random() * symbols.length)];
    particle.style.position = 'absolute';
    particle.style.left = Math.random() * 100 + 'vw';
    particle.style.top = Math.random() * 100 + 'vh';
    particle.style.fontSize = Math.random() * 20 + 10 + 'px';
    particle.style.opacity = Math.random() * 0.6;
    container.appendChild(particle);

    gsap.to(particle, {
        y: "random(-100, 100)",
        x: "random(-50, 50)",
        rotation: "random(-360, 360)",
        duration: "random(4, 8)",
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut"
    });
}

// 4. Envelope Logic
function toggleLetter() {
    document.querySelector('.envelope-wrapper').classList.toggle('open');
}

// 5. Fireworks Logic
function launchFireworks() {
    const duration = 10 * 1000;
    const animationEnd = Date.now() + duration;

    const interval = setInterval(function() {
        const timeLeft = animationEnd - Date.now();
        if (timeLeft <= 0) return clearInterval(interval);

        confetti({
            particleCount: 40,
            startVelocity: 30,
            spread: 360,
            origin: { x: Math.random(), y: Math.random() - 0.2 },
            colors: ['#ff4d6d', '#ff85a1', '#e2afff', '#ffffff']
        });
    }, 400);
}

// 6. Scroll Trigger
let fired = false;
window.addEventListener('scroll', () => {
    const slide7 = document.getElementById('slide7');
    if(slide7) {
        const rect = slide7.getBoundingClientRect();
        if (rect.top < window.innerHeight && !fired) {
            launchFireworks();
            fired = true;
        }
    }
});