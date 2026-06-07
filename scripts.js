/**
 * ==========================================
 * PAULUS ALIM - PERSONAL PORTFOLIO JS ENGINE
 * Features: 
 *   1. Low-overhead Interactive Particle Canvas (WAN/LAN Simulator)
 *   2. Custom System Diagnostic Terminal Typist
 *   3. Career Timeline Data Engine
 *   4. Encrypted Contact Form Uplink Simulator
 *   5. Mobile UI Controllers
 * ==========================================
 */

document.addEventListener('DOMContentLoaded', () => {
    initNetworkCanvas();
    initTerminalBoot();
    initExperienceEngine();
    initContactForm();
    initMobileNav();
    initNavbarScroll();
});

/* ==========================================
 * 1. INTERACTIVE CANVAS (WAN/LAN SIMULATOR)
 * ==========================================
 */
function initNetworkCanvas() {
    const canvas = document.getElementById('network-canvas');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    
    let particles = [];
    let mouse = { x: null, y: null, radius: 140 };
    
    // Set dynamic sizing
    function resizeCanvas() {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
        initParticles();
    }
    
    // Node particle prototype
    class Particle {
        constructor(x, y, dx, dy, size) {
            this.x = x;
            this.y = y;
            this.dx = dx;
            this.dy = dy;
            this.size = size;
            this.baseSize = size;
        }
        
        draw() {
            ctx.beginPath();
            ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2, false);
            ctx.fillStyle = 'rgba(0, 229, 255, 0.45)';
            ctx.fill();
        }
        
        update() {
            // Collision detection with canvas edges
            if (this.x + this.size > canvas.width || this.x - this.size < 0) {
                this.dx = -this.dx;
            }
            if (this.y + this.size > canvas.height || this.y - this.size < 0) {
                this.dy = -this.dy;
            }
            
            // Mouse interaction (gravity attract effect)
            if (mouse.x !== null && mouse.y !== null) {
                let distHex = mouse.x - this.x;
                let distV = mouse.y - this.y;
                let distance = Math.sqrt(distHex * distHex + distV * distV);
                
                if (distance < mouse.radius) {
                    const force = (mouse.radius - distance) / mouse.radius;
                    // Gently pull particles toward the cursor
                    this.x -= distHex * force * 0.03;
                    this.y -= distV * force * 0.03;
                    this.size = this.baseSize * (1 + force * 1.2);
                } else {
                    if (this.size > this.baseSize) {
                        this.size -= 0.1;
                    }
                }
            }
            
            // Move particle
            this.x += this.dx;
            this.y += this.dy;
            
            this.draw();
        }
    }
    
    // Initialize node array based on resolution
    function initParticles() {
        particles = [];
        // Fewer nodes on mobile for maximum rendering speed (60FPS protection)
        const densityMultiplier = window.innerWidth < 768 ? 0.025 : 0.06;
        const numberOfParticles = Math.floor((canvas.width * canvas.height) / 9000 * densityMultiplier);
        
        for (let i = 0; i < numberOfParticles; i++) {
            let size = Math.random() * 2 + 1.5;
            let x = Math.random() * (canvas.width - size * 2) + size * 2;
            let y = Math.random() * (canvas.height - size * 2) + size * 2;
            let dx = (Math.random() - 0.5) * 0.45;
            let dy = (Math.random() - 0.5) * 0.45;
            
            particles.push(new Particle(x, y, dx, dy, size));
        }
    }
    
    // Connect particles with faint networking links
    function drawConnections() {
        let maxDistance = window.innerWidth < 768 ? 95 : 125;
        for (let i = 0; i < particles.length; i++) {
            for (let j = i; j < particles.length; j++) {
                let distHex = particles[i].x - particles[j].x;
                let distV = particles[i].y - particles[j].y;
                let distance = Math.sqrt(distHex * distHex + distV * distV);
                
                if (distance < maxDistance) {
                    let alpha = (1 - (distance / maxDistance)) * 0.09;
                    
                    // Thicken connections if cursor is close
                    if (mouse.x !== null && mouse.y !== null) {
                        let distMouseI = mouse.x - particles[i].x;
                        let distMouseV = mouse.y - particles[i].y;
                        let distI = Math.sqrt(distMouseI * distMouseI + distMouseV * distMouseV);
                        
                        if (distI < mouse.radius) {
                            alpha *= 2.5;
                        }
                    }
                    
                    ctx.strokeStyle = `rgba(0, 229, 255, ${alpha})`;
                    ctx.lineWidth = 1;
                    ctx.beginPath();
                    ctx.moveTo(particles[i].x, particles[i].y);
                    ctx.lineTo(particles[j].x, particles[j].y);
                    ctx.stroke();
                }
            }
        }
    }
    
    // Main animation loop
    function animate() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        
        for (let i = 0; i < particles.length; i++) {
            particles[i].update();
        }
        
        drawConnections();
        requestAnimationFrame(animate);
    }
    
    // Track cursor events
    window.addEventListener('mousemove', (e) => {
        mouse.x = e.clientX;
        mouse.y = e.clientY;
    });
    
    window.addEventListener('mouseleave', () => {
        mouse.x = null;
        mouse.y = null;
    });
    
    // Resize listeners
    window.addEventListener('resize', resizeCanvas);
    
    resizeCanvas();
    animate();
}

/* ==========================================
 * 2. DIAGNOSTIC BOOT TERMINAL TYPIST
 * ==========================================
 */
function initTerminalBoot() {
    const consoleBody = document.getElementById('hud-body');
    if (!consoleBody) return;
    
    const bootLines = [
        { text: 'guest@paulusalim.net:~$ ./run_diagnostics.sh', type: 'cmd' },
        { text: '[*] INITIALIZING SECURE OPS DIAGNOSTIC PORTAL...', type: 'info' },
        { text: '[+] SYSTEM CLEARANCE LEVEL: MILITARY INTEL / MEDICAL INF', type: 'success' },
        { text: '[*] SCANNING CERTIFICATE DATABASE...', type: 'info' },
        { text: '[+] CREDENTIAL MATCHED: CompTIA Security+ [ID: COMP001]', type: 'success' },
        { text: '[+] CREDENTIAL MATCHED: CompTIA A+ [ID: COMP002]', type: 'success' },
        { text: '[*] RESOLVING ROUTER PATHWAYS & NETWORK ADAPTERS...', type: 'info' },
        { text: '[!] WAN_LATENCY: 12ms | GATEWAY_STATUS: ROUTING_ACTIVE', type: 'warning' },
        { text: '[*] SYNCING CAREER TIMELINE SEQUENCES...', type: 'info' },
        { text: '[+] NEMOURS IMAGING DATA STREAMS ESTABLISHED.', type: 'success' },
        { text: '[+] SYSTEMS DIAGNOSTIC BOOT COMPLETE. ALL SYSTEMS NOMINAL.', type: 'success' },
        { text: 'guest@paulusalim.net:~$ portal_loaded_successfully --welcome', type: 'cmd' }
    ];
    
    let lineIndex = 0;
    
    function writeNextLine() {
        if (lineIndex < bootLines.length) {
            const lineData = bootLines[lineIndex];
            const lineElement = document.createElement('div');
            lineElement.className = 'hud-line';
            
            if (lineData.type === 'cmd') {
                lineElement.classList.add('cmd');
            } else if (lineData.type === 'success') {
                lineElement.classList.add('success');
            } else if (lineData.type === 'warning') {
                lineElement.classList.add('warning');
            }
            
            consoleBody.appendChild(lineElement);
            
            // Simulate realistic human typing delay
            let charIndex = 0;
            const textToType = lineData.text;
            
            function typeChar() {
                if (charIndex < textToType.length) {
                    lineElement.textContent += textToType[charIndex];
                    charIndex++;
                    // Slight variation in typing speed
                    setTimeout(typeChar, Math.random() * 15 + 10);
                } else {
                    lineElement.style.opacity = '1';
                    lineIndex++;
                    // Pause between commands/responses
                    const pauseDelay = lineData.type === 'cmd' ? 600 : 350;
                    setTimeout(writeNextLine, pauseDelay);
                }
            }
            
            typeChar();
        } else {
            // Append terminal blinking cursor once finished
            const cursorLine = document.createElement('div');
            cursorLine.className = 'hud-line cmd';
            cursorLine.innerHTML = 'guest@paulusalim.net:~$ <span class="hud-cursor"></span>';
            cursorLine.style.opacity = '1';
            consoleBody.appendChild(cursorLine);
        }
    }
    
    // Kick off boot-up typist
    setTimeout(writeNextLine, 500);
}

/* ==========================================
 * 3. EXPERIENCE ENGINE (CAREER OPERATIONS HUB)
 * ==========================================
 */
const jobDetails = {
    nemours: {
        role: "Imaging Informatics Tech Support",
        company: "Nemours Children's Health",
        type: "Full-time",
        dates: "Sep 2024 - Present (1 yr 9 mos)",
        location: "Wilmington, DE",
        themeClass: "clinical",
        desc: "Architecting diagnostic workstation reliability and managing advanced clinical imaging pipelines to support premium healthcare delivery. Interfacing daily with medical and administrative teams to secure system network performance.",
        bullets: [
            "<span class='op-bullet-bold'>Informatics Administration:</span> Coordinate operational support for advanced medical imaging informatics systems and critical patient diagnostic platforms.",
            "<span class='op-bullet-bold'>Systems Optimization:</span> Implement, configure, and maintain high-resolution diagnostic workstations, medical displays, and clinical software engines.",
            "<span class='op-bullet-bold'>Network Support:</span> Conduct localized diagnostic checks of PACS systems, network routers, and high-volume clinical databases to maintain absolute stability.",
            "<span class='op-bullet-bold'>SLA Security:</span> Act as primary resolver for advanced engineering escalation tickets, ensuring strict compliance with HIPAA and healthcare data standards."
        ]
    },
    one23: {
        role: "Lead Technical Specialist",
        company: "The One 23 Group",
        type: "Contract",
        dates: "Feb 2022 - Sep 2024 (2 yrs 8 mos)",
        location: "United States (Remote)",
        themeClass: "cyber",
        desc: "Supervised technical contracting operations specializing in telecommunications and implementation of system policies. Maintained strict alignment with organizational quality thresholds.",
        bullets: [
            "<span class='op-bullet-bold'>Technical Leadership:</span> Mentored and guided a distributed team of systems operators on software installations, hardware setups, and network mapping.",
            "<span class='op-bullet-bold'>Implementation of Policies:</span> Authored, audited, and deployed standardized operational policies in compliance with federal telecommunication guidelines.",
            "<span class='op-bullet-bold'>Infrastructure Testing:</span> Monitored and validated the integrity of distributed VoIP platforms, WAN routers, and cellular uplink terminals.",
            "<span class='op-bullet-bold'>Advanced Integrations:</span> Programmed systems configuration standards to ensure smooth integrations of client software interfaces with minimal downtime."
        ]
    },
    usarmy: {
        role: "Engineer & Military Intelligence Maintainer",
        company: "US Army",
        type: "Contract (TMR)",
        dates: "Aug 2016 - Aug 2024 (8 yrs 1 mo)",
        location: "Fort Liberty, NC / Global",
        themeClass: "cyber",
        desc: "Commanded the system administration, security hardening, and technical integration of tactical Military Intelligence computational clusters, high-security local databases, and WAN links.",
        bullets: [
            "<span class='op-bullet-bold'>System Maintenance:</span> Maintained, configured, and secured computer network operations, computer hardware stacks, and tactical battlefield software suites.",
            "<span class='op-bullet-bold'>Network Testing:</span> Evaluated and stress-tested complex local area networks (LAN), wide area networks (WAN), secure routers, hardware switches, wireless controllers, hubs, and cryptographic gear.",
            "<span class='op-bullet-bold'>Strategic Compliance:</span> Supported the development and implementation of rigorous information policies, system architectures, and disaster recovery strategies complying with strict Department of Defense (DoD) security regulations.",
            "<span class='op-bullet-bold'>Hardware Diagnostics:</span> Diagnosed hardware malfunctions, resolved firmware vulnerabilities, and integrated specialized tactical software layers."
        ]
    },
    tmrinc: {
        role: "Technical Specialist / Networking",
        company: "TMR, Inc.",
        type: "Contract",
        dates: "Jul 2021 - Feb 2022 (8 mos)",
        location: "Delaware, US",
        themeClass: "cyber",
        desc: "Provided premium enterprise systems and network assistance. Served as the highly reliable initial point of contact for high-priority engineering solutions.",
        bullets: [
            "<span class='op-bullet-bold'>Enterprise Support:</span> Supported 70,000+ national end-users as primary technician for resolution of diverse IT, software, hardware, and network issues.",
            "<span class='op-bullet-bold'>Remote Diagnosis:</span> Handled general troubleshooting for Windows 10, macOS, Active Directory, network connections, secure browsers, mail protocols, and external hardware.",
            "<span class='op-bullet-bold'>Escalation Management:</span> Collaborated directly with multiple tiers of engineering management to quickly resolve complex network infrastructure anomalies via phone and secure remote tools.",
            "<span class='op-bullet-bold'>Knowledge Base Documentation:</span> Logged and categorized every support ticket using the Remedy ecosystem, authoring new technical documentation for future troubleshooting."
        ]
    }
};

function initExperienceEngine() {
    const timeline = document.getElementById('op-timeline');
    const panel = document.getElementById('op-panel');
    if (!timeline || !panel) return;
    
    const tabs = timeline.querySelectorAll('.op-tab');
    
    function renderJob(jobKey) {
        const job = jobDetails[jobKey];
        if (!job) return;
        
        // Remove existing active states
        tabs.forEach(tab => {
            tab.classList.remove('active', 'active-clinical');
            tab.setAttribute('aria-selected', 'false');
        });
        
        // Add active state to clicked tab
        const activeTab = Array.from(tabs).find(tab => tab.dataset.job === jobKey);
        if (activeTab) {
            if (job.themeClass === 'clinical') {
                activeTab.classList.add('active', 'active-clinical');
            } else {
                activeTab.classList.add('active');
            }
            activeTab.setAttribute('aria-selected', 'true');
        }
        
        // Build bullets HTML
        const bulletsHTML = job.bullets.map(bullet => `
            <li class="op-bullet ${job.themeClass === 'clinical' ? 'clinical-bullet' : ''}">
                ${bullet}
            </li>
        `).join('');
        
        // Crossfade animation
        panel.classList.remove('show');
        
        setTimeout(() => {
            panel.innerHTML = `
                <div class="op-panel-header ${job.themeClass === 'clinical' ? 'clinical' : ''}">
                    <div class="op-header-info">
                        <h3 class="op-header-role">${job.role}</h3>
                        <div class="op-header-company ${job.themeClass === 'clinical' ? 'clinical' : ''}">
                            ${job.company}
                        </div>
                        <div class="op-header-meta">
                            <span class="op-meta-item">
                                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                                    <rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect>
                                    <line x1="16" y1="2" x2="16" y2="6"></line>
                                    <line x1="8" y1="2" x2="8" y2="6"></line>
                                    <line x1="3" y1="10" x2="21" y2="10"></line>
                                </svg>
                                <span>${job.dates}</span>
                            </span>
                            <span class="op-meta-item">
                                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                                    <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path>
                                    <circle cx="12" cy="10" r="3"></circle>
                                </svg>
                                <span>${job.location}</span>
                            </span>
                        </div>
                    </div>
                </div>
                <div class="op-panel-body">
                    <p class="op-panel-desc">${job.desc}</p>
                    <ul class="op-panel-bullets">
                        ${bulletsHTML}
                    </ul>
                </div>
            `;
            
            panel.classList.add('show');
        }, 150);
    }
    
    // Wire up event listeners to tabs
    tabs.forEach(tab => {
        tab.addEventListener('click', (e) => {
            const jobKey = tab.dataset.job;
            renderJob(jobKey);
        });
    });
    
    // Initial render
    renderJob('nemours');
}

/* ==========================================
 * 4. SECURE CONTACT UPLINK TRANSMISSION
 * ==========================================
 */
function initContactForm() {
    const form = document.getElementById('uplink-form');
    const wrapper = document.getElementById('contact-form-wrapper');
    const statusText = document.getElementById('form-status-terminal');
    const submitBtn = document.getElementById('submit-btn');
    if (!form || !wrapper || !statusText || !submitBtn) return;
    
    form.addEventListener('submit', (e) => {
        e.preventDefault();
        
        // Prevent double click
        submitBtn.disabled = true;
        
        // Emulate realistic terminal-themed transmission logs
        let sequence = [
            { text: "ESTABLISHING ENCRYPTED SECURE TUNNEL...", delay: 0 },
            { text: "NEGOTIATING COMPTIA SEC+ AES KEY...", delay: 700 },
            { text: "PACKETIZING PAYLOAD & ENCRYPTING HEADERS...", delay: 1400 },
            { text: "ROUTING VIA GATEWAY TO COMS_SYS...", delay: 2100 },
            { text: "TRANSMISSION SUCCESSFUL.", delay: 2800 }
        ];
        
        sequence.forEach(step => {
            setTimeout(() => {
                statusText.textContent = step.text;
                if (step.text.includes("SUCCESS")) {
                    statusText.style.color = 'var(--color-clinical)';
                    renderSuccessScreen();
                } else {
                    statusText.style.color = 'var(--color-cyber)';
                }
            }, step.delay);
        });
        
        function renderSuccessScreen() {
            setTimeout(() => {
                wrapper.innerHTML = `
                    <div class="contact-success-screen">
                        <div class="success-shield">
                            <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5">
                                <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path>
                                <polyline points="9 11 12 14 17 9"></polyline>
                            </svg>
                        </div>
                        <h3 class="op-header-role" style="color: var(--color-clinical);">Transmission Confirmed</h3>
                        <p class="section-desc" style="max-width: 500px; margin: 0 auto;">
                            Your secure communications payload has been successfully routed. Paulus Alim's technical uplink is active and will respond to your transmission shortly. Thank you.
                        </p>
                    </div>
                `;
            }, 600);
        }
    });
}

/* ==========================================
 * 5. MOBILE NAVIGATION CONTROLLER
 * ==========================================
 */
function initMobileNav() {
    const toggle = document.getElementById('nav-toggle');
    const panel = document.getElementById('mobile-nav-panel');
    const close = document.getElementById('mobile-nav-close');
    const links = document.querySelectorAll('.mobile-link');
    
    if (!toggle || !panel || !close) return;
    
    function openMenu() {
        panel.classList.add('open');
        document.body.style.overflow = 'hidden'; // Lock background scrolling
    }
    
    function closeMenu() {
        panel.classList.remove('open');
        document.body.style.overflow = 'auto'; // Unlock background scrolling
    }
    
    toggle.addEventListener('click', openMenu);
    close.addEventListener('click', closeMenu);
    
    // Close panel when clicking mobile links
    links.forEach(link => {
        link.addEventListener('click', closeMenu);
    });
}

/* ==========================================
 * 6. AUXILIARY SCROLL INTERACTION
 * ==========================================
 */
function initNavbarScroll() {
    const navbar = document.getElementById('navbar');
    if (!navbar) return;
    
    window.addEventListener('scroll', () => {
        if (window.scrollY > 40) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });
}
