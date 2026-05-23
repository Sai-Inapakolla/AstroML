/* ==========================================================================
   ASTROML COSMIC JAVASCRIPT MOTOR
   Live Canvas Starfield, Dynamic Preset Loading, and Spectroscopic Scan Matrix
   ========================================================================== */

// --- 1. LIVE CANVAS STARFIELD BACKGROUND MOTOR ---
const canvas = document.getElementById('starfield');
const ctx = canvas.getContext('2d');

let stars = [];
let numStars = 250;
let warpSpeed = 1;
let targetWarpSpeed = 1;

function resizeCanvas() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    initStars();
}

class Star {
    constructor() {
        this.reset();
    }
    
    reset() {
        this.x = (Math.random() - 0.5) * canvas.width;
        this.y = (Math.random() - 0.5) * canvas.height;
        this.z = Math.random() * canvas.width;
        this.pz = this.z;
    }
    
    update() {
        // Decrease z to move the star closer (outwards from center)
        this.z -= warpSpeed;
        if (this.z <= 0) {
            this.reset();
            this.z = canvas.width;
            this.pz = this.z;
        }
    }
    
    draw() {
        // Project 3D coordinates onto 2D viewport
        const sx = (this.x / this.z) * canvas.width * 0.8 + canvas.width / 2;
        const sy = (this.y / this.z) * canvas.height * 0.8 + canvas.height / 2;
        
        // Calculate size based on distance
        const r = (1 - this.z / canvas.width) * 2.5 + 0.5;
        
        // Calculate previous position for space-warp streak lines
        const px = (this.x / this.pz) * canvas.width * 0.8 + canvas.width / 2;
        const py = (this.y / this.pz) * canvas.height * 0.8 + canvas.height / 2;
        
        this.pz = this.z;
        
        // Render star
        ctx.beginPath();
        if (warpSpeed > 5) {
            // Draw space-streak
            ctx.strokeStyle = `rgba(255, 255, 255, ${0.1 + (1 - this.z / canvas.width)})`;
            ctx.lineWidth = r * 0.5;
            ctx.moveTo(px, py);
            ctx.lineTo(sx, sy);
            ctx.stroke();
        } else {
            // Draw standard glowing star point
            ctx.arc(sx, sy, r, 0, Math.PI * 2);
            ctx.fillStyle = `rgba(255, 255, 255, ${0.4 + (1 - this.z / canvas.width) * 0.6})`;
            ctx.shadowBlur = r * 3;
            ctx.shadowColor = '#ffffff';
            ctx.fill();
            ctx.shadowBlur = 0; // reset glow
        }
    }
}

function initStars() {
    stars = [];
    for (let i = 0; i < numStars; i++) {
        stars.push(new Star());
    }
}

function animateStarfield() {
    // Semi-transparent background clear for smooth ghost streaks during warp
    if (warpSpeed > 5) {
        ctx.fillStyle = 'rgba(3, 3, 12, 0.25)';
        ctx.fillRect(0, 0, canvas.width, canvas.height);
    } else {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
    }
    
    // Smooth transition warpSpeed to targetWarpSpeed
    warpSpeed += (targetWarpSpeed - warpSpeed) * 0.05;
    
    stars.forEach(star => {
        star.update();
        star.draw();
    });
    
    requestAnimationFrame(animateStarfield);
}

// Initialise starfield
window.addEventListener('resize', resizeCanvas);
resizeCanvas();
initStars();
animateStarfield();


// --- 2. CELESTIAL SPECIMEN PRESETS ---
const PRESETS = {
    galaxy: { alpha: 154.20, delta: 38.90, u: 18.0, g: 17.2, r: 16.9, i: 16.7, z: 16.6 },
    star:   { alpha: 110.80, delta: 11.50, u: 20.8, g: 19.4, r: 18.8, i: 18.5, z: 18.3 },
    qso:    { alpha: 183.534, delta: 18.792, u: 19.2, g: 18.9, r: 18.7, i: 18.6, z: 18.5 }
};

function fillPreset(type) {
    const data = PRESETS[type];
    if (!data) return;
    
    // Fill values in form input elements
    Object.keys(data).forEach(key => {
        const input = document.getElementById(key);
        if (input) {
            input.value = data[key];
            // Visual pulse highlight on preset load
            input.style.borderColor = 'rgba(0, 243, 255, 0.6)';
            setTimeout(() => {
                input.style.borderColor = '';
            }, 600);
        }
    });
}


// --- 3. INFERENCE SCAN & TELEMETRY API SUBMISSION ---
function submitTelemetry(event) {
    event.preventDefault();
    
    const alpha = parseFloat(document.getElementById('alpha').value);
    const delta = parseFloat(document.getElementById('delta').value);
    const u = parseFloat(document.getElementById('u').value);
    const g = parseFloat(document.getElementById('g').value);
    const r = parseFloat(document.getElementById('r').value);
    const i = parseFloat(document.getElementById('i').value);
    const z = parseFloat(document.getElementById('z').value);

    // Update Telemetry display in loading radar
    document.getElementById('tele-val-dec').innerText = delta.toFixed(3);
    document.getElementById('tele-val-ra').innerText = alpha.toFixed(3);

    // Toggle States: Show Loading Radar
    document.getElementById('state-empty').classList.add('hidden');
    document.getElementById('state-results').classList.add('hidden');
    document.getElementById('state-loading').classList.remove('hidden');

    // Trigger starfield warp speed streak animation
    targetWarpSpeed = 16;

    // Simulate real-time diagnostic terminal streams
    const terminalLines = [
        "> Spectroscopic Filter Calibration: COMPLETE",
        "> SDSS Photometric Flux Ratios Compiled",
        "> Redshift offset vectoring standardizing...",
        "> Invoking XGBoost Parallel Multi-Classifier...",
        "> Accessing Star Override photometric rules..."
    ];
    
    const termContainer = document.querySelector('.scanning-terminal');
    termContainer.innerHTML = '<div class="term-line">> Initializing spectroscopic filters...</div>';
    
    terminalLines.forEach((line, index) => {
        setTimeout(() => {
            const div = document.createElement('div');
            div.className = 'term-line';
            div.innerText = line;
            termContainer.appendChild(div);
            // Auto scroll terminal
            termContainer.scrollTop = termContainer.scrollHeight;
        }, (index + 1) * 350);
    });

    // Make AJAX POST request to python backend API
    fetch('/api/classify', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify({ alpha, delta, u, g, r, i, z })
    })
    .then(response => response.json())
    .then(payload => {
        // Wait at least 2.2 seconds to let the scanning animation fully render for visual experience
        setTimeout(() => {
            if (payload.status === "success") {
                renderResults(payload.data);
            } else {
                alert(`Error: ${payload.error}`);
                resetToEmptyState();
            }
        }, 2200);
    })
    .catch(err => {
        console.error(err);
        setTimeout(() => {
            alert("Connection error to AstroML server.");
            resetToEmptyState();
        }, 2200);
    });
}

function resetToEmptyState() {
    targetWarpSpeed = 1;
    document.getElementById('state-loading').classList.add('hidden');
    document.getElementById('state-results').classList.add('hidden');
    document.getElementById('state-empty').classList.remove('hidden');
}


// --- 4. RENDER PREDICTION RESULTS & COSMIC VISUALS ---
function renderResults(res) {
    // 1. Slow down starfield to normal speed
    targetWarpSpeed = 1.2;

    // 2. Hide loading overlay and show result dashboard
    document.getElementById('state-loading').classList.add('hidden');
    document.getElementById('state-results').classList.remove('hidden');

    // 3. Populate structured metrics
    document.getElementById('res-class').innerText = res.class;
    document.getElementById('res-model').innerText = `Primary Engine: ${res.model_used}`;
    document.getElementById('res-redshift').innerText = res.class === "STAR" ? "0.0000" : res.redshift.toFixed(4);
    document.getElementById('res-redshift-desc').innerText = res.class === "STAR" ? "Milky Way velocity bound" : "Cosmological expansion offset";
    document.getElementById('res-mpc').innerText = res.class === "STAR" ? "0.00" : res.mpc.toFixed(2);
    
    // Scale light-years readable display
    if (res.class === "STAR") {
        document.getElementById('res-lightyears').innerText = "~3.2K";
        document.querySelector('#res-lightyears + .m-desc').innerText = "Est. Stellar proximity (LY)";
    } else {
        const ly_billion = res.lightyears / 1e9;
        document.getElementById('res-lightyears').innerText = `${ly_billion.toFixed(3)} B`;
        document.querySelector('#res-lightyears + .m-desc').innerText = "Billion light-years travelled";
    }

    // 4. Update Scientific Interpretation
    document.getElementById('res-interpretation').innerText = res.interpretation;

    // 5. Update circular radial progress ring confidence
    const circle = document.getElementById('res-ring');
    const radius = circle.r.baseVal.value;
    const circumference = radius * 2 * Math.PI;
    
    circle.style.strokeDasharray = `${circumference} ${circumference}`;
    
    const confidencePct = res.confidence * 100;
    document.getElementById('res-confidence').innerText = `${confidencePct.toFixed(1)}%`;
    
    const offset = circumference - (res.confidence * circumference);
    circle.style.strokeDashoffset = offset;

    // 6. Update visual theme (Neon Back-Glow & Color accent) based on class
    const glow = document.getElementById('result-back-glow');
    const title = document.getElementById('res-class');
    
    // Default resets
    circle.style.stroke = 'var(--accent-cyan)';
    title.style.color = '#ffffff';
    
    if (res.class === "GALAXY") {
        glow.style.background = 'radial-gradient(circle, rgba(0, 243, 255, 0.25) 0%, transparent 70%)';
        title.style.textShadow = '0 0 20px rgba(0, 243, 255, 0.5)';
        circle.style.stroke = 'var(--accent-cyan)';
    } else if (res.class === "STAR") {
        glow.style.background = 'radial-gradient(circle, rgba(255, 170, 0, 0.25) 0%, transparent 70%)';
        title.style.textShadow = '0 0 20px rgba(255, 170, 0, 0.5)';
        circle.style.stroke = 'var(--accent-gold)';
    } else if (res.class === "QSO") {
        glow.style.background = 'radial-gradient(circle, rgba(214, 0, 255, 0.25) 0%, transparent 70%)';
        title.style.textShadow = '0 0 20px rgba(214, 0, 255, 0.5)';
        circle.style.stroke = 'var(--accent-purple)';
    }

    // 7. Update Cosmological Scale Visualizer
    const fill = document.getElementById('res-scale-fill');
    const node = document.getElementById('res-scale-node');
    const nodeLabel = document.getElementById('res-scale-label');
    
    let scalePercent = 0;
    
    if (res.class === "STAR") {
        scalePercent = 15; // Milky Way range
        nodeLabel.innerText = "Milky Way Star";
    } else {
        // Logarithmic scale mapping based on distance in Megaparsecs (Mpc)
        // Earth (0 Mpc) -> 0%
        // Milky Way (~0.01 Mpc) -> 20%
        // Andromeda (~0.77 Mpc) -> 40%
        // Nearby Galaxies (~10-100 Mpc) -> 60%
        // Deep Quasars (100 - 4500 Mpc) -> 80%
        // Observable Horizon (14,000 Mpc) -> 100%
        const d = res.mpc;
        if (d < 1) {
            scalePercent = 35 + d * 5; // Near Andromeda
            nodeLabel.innerText = "Local Group";
        } else if (d < 100) {
            scalePercent = 40 + (d / 100) * 20; // Nearby galaxies
            nodeLabel.innerText = "Supercluster";
        } else if (d < 1500) {
            scalePercent = 60 + (d / 1500) * 20; // Deep quasars / Galaxies
            nodeLabel.innerText = "Deep Space";
        } else {
            scalePercent = 80 + Math.min((d / 14000) * 20, 19); // Cosmological horizon limits
            nodeLabel.innerText = "Observable Edge";
        }
    }
    
    fill.style.width = `${scalePercent}%`;
    node.style.left = `${scalePercent}%`;
}
