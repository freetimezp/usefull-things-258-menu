const canvas = document.getElementById("spark");
const ctx = canvas.getContext("2d");

function resize() {
    canvas.width = innerWidth;
    canvas.height = innerHeight;
}
resize();
window.addEventListener("resize", resize);

/* =====================================================
    FLOATING PARTICLES (existing)
===================================================== */
const particles = [];
const COUNT = 70;

class Particle {
    constructor() {
        this.reset();
    }

    reset() {
        this.x = Math.random() * canvas.width;
        this.y = Math.random() * canvas.height;
        this.size = Math.random() * 3 + 1;
        this.speedY = Math.random() * 0.5 + 0.2;
        this.alpha = Math.random() * 0.5 + 0.4;
    }

    draw() {
        ctx.beginPath();
        ctx.fillStyle = `rgba(120,255,200,${this.alpha})`;
        ctx.shadowColor = "#7affda";
        ctx.shadowBlur = 12;
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx.fill();
    }

    update() {
        this.y += this.speedY;
        if (this.y > canvas.height) this.reset();
    }
}

for (let i = 0; i < COUNT; i++) particles.push(new Particle());

/* =====================================================
    FALLING STARS (meteors)
===================================================== */
const meteors = [];
const METEOR_COUNT = 6;

class Meteor {
    constructor() {
        this.reset();
    }

    reset() {
        this.x = Math.random() * canvas.width;
        this.y = -100 - Math.random() * 300;
        this.length = Math.random() * 120 + 10;
        this.speed = Math.random() * 6 + 5;
        this.angle = Math.PI / 4; // 45° diagonal
        this.alpha = Math.random() * 0.4 + 0.2;
    }

    draw() {
        const endX = this.x + this.length * Math.cos(this.angle);
        const endY = this.y + this.length * Math.sin(this.angle);

        ctx.strokeStyle = `rgba(255,255,255,${this.alpha})`;
        ctx.lineWidth = 2;
        ctx.lineCap = "round";

        ctx.shadowColor = "#ffffff";
        ctx.shadowBlur = 20;

        ctx.beginPath();
        ctx.moveTo(this.x, this.y);
        ctx.lineTo(endX, endY);
        ctx.stroke();
    }

    update() {
        this.x += this.speed;
        this.y += this.speed;

        if (this.y > canvas.height + 200) this.reset();
    }
}

for (let i = 0; i < METEOR_COUNT; i++) meteors.push(new Meteor());

/* =====================================================
    LIQUID BLOB 
===================================================== */

let blobTime = 0;

function drawBlob() {
    const x = canvas.width * 0.75;
    const y = canvas.height * 0.7;

    const baseRadius = canvas.height * 0.27;
    const points = 80; // smoothness
    const noiseSpeed = 0.0025; // animation speed
    const noiseAmount = 40; // how strong blob moving

    ctx.save();
    ctx.translate(x, y);

    ctx.beginPath();

    for (let i = 0; i < points; i++) {
        const angle = (Math.PI * 2 * i) / points;

        // tiny smooth fake-noise using sin + cos mix
        const fakeNoise = Math.sin(i * 0.6 + blobTime) * 0.5 + Math.cos(i * 0.35 + blobTime * 0.7) * 0.5;

        const radius = baseRadius + fakeNoise * noiseAmount;

        const px = Math.cos(angle) * radius;
        const py = Math.sin(angle) * radius;

        if (i === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
    }

    ctx.closePath();

    // Fill Gradient (soft glowing substance)
    const gr = ctx.createRadialGradient(0, 0, baseRadius * 0.2, 0, 0, baseRadius);
    gr.addColorStop(0, "rgba(130,255,220,0.75)");
    gr.addColorStop(0.4, "rgba(90,230,200,0.6)");
    gr.addColorStop(1, "rgba(20,70,60,0.6)");

    ctx.fillStyle = gr;

    ctx.shadowColor = "rgba(120,255,200,0.5)";
    ctx.shadowBlur = 45;

    ctx.fill();

    ctx.restore();

    blobTime += noiseSpeed * 60;
}

/* =====================================================
    ANIMATION
===================================================== */
function animate() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    // blob behind all
    drawBlob();

    // particles
    particles.forEach((p) => {
        p.update();
        p.draw();
    });

    // falling stars
    meteors.forEach((m) => {
        m.update();
        m.draw();
    });

    requestAnimationFrame(animate);
}

animate();
