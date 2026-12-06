/* ==========================================================================
           EASY CUSTOMIZATION CONFIGURATION
           Put your photos in the "assets/" folder and write their filenames below
           so they are permanently locked in for her!
           ========================================================================== */
        const GIFT_CONFIG = {
            // 0. Her Featured Portrait inside the Golden Locket:
            // Example: herPhotoUrl: "assets/her.jpg",
            herName: "Barbara Amoako — My Baby Ketewa ❤️",
            herPhotoUrl: "assets/top_pic.jpeg",

            // 1. Your Heartfelt Christmas Message (each string appears one line at a time)
            messageLines: [
                "My dearest Baby Ketewa,",
                "Barbara Amoako, you are the most beautiful blessing in my life.",
                "Every smile of yours feels like home, and every moment with you makes my heart love you even more.",
                "This Christmas, I want you to know that I choose you—in every season, in every memory, and in every dream of tomorrow.",
                "May this beautiful day wrap you in all the love, peace, joy, and magic you deserve.",
                "Merry Christmas, my love. Forever yours. ❤️"
            ],

            // 2. Optional Personal Pictures (Set showMemories to false if you want to hide this section)
            // Example: imageUrl: "assets/photo1.jpg",
            showMemories: true,
            memories: [
                {
                    imageUrl: "assets/memories_2.jpeg", 
                    caption: "My favorite smile ✨",
                    placeholderText: "My Favorite Smile"
                },
                {
                    imageUrl: "assets/memories_1.jpeg", 
                    caption: "Every moment with you ❤️",
                    placeholderText: "Every Moment"
                },
                {
                    imageUrl: "assets/memories_3.jpeg", 
                    caption: "Here's to many more Christmases 🎄",
                    placeholderText: "Merry Christmas"
                }
            ]
        };

        /* ==========================================================================
           DELICATE CHRISTMAS MUSIC BOX SYNTHESIZER (Web Audio API - No External Files)
           ========================================================================== */
        const MusicBox = {
            ctx: null,
            isPlaying: false,
            timerId: null,
            step: 0,
            melody: [
                { f: 659.25, d: 0.35 }, { f: 659.25, d: 0.35 }, { f: 659.25, d: 0.7 },
                { f: 659.25, d: 0.35 }, { f: 659.25, d: 0.35 }, { f: 659.25, d: 0.7 },
                { f: 659.25, d: 0.35 }, { f: 783.99, d: 0.35 }, { f: 523.25, d: 0.45 }, { f: 587.33, d: 0.25 },
                { f: 659.25, d: 1.2 },
                { f: 698.46, d: 0.35 }, { f: 698.46, d: 0.35 }, { f: 698.46, d: 0.45 }, { f: 698.46, d: 0.25 },
                { f: 698.46, d: 0.35 }, { f: 659.25, d: 0.35 }, { f: 659.25, d: 0.35 }, { f: 659.25, d: 0.35 },
                { f: 659.25, d: 0.35 }, { f: 587.33, d: 0.35 }, { f: 587.33, d: 0.35 }, { f: 659.25, d: 0.35 },
                { f: 587.33, d: 0.7 }, { f: 783.99, d: 0.7 }
            ],
            playNote(freq, duration) {
                if (!this.ctx) {
                    const AudioContextClass = window.AudioContext || window.webkitAudioContext;
                    if (!AudioContextClass) return;
                    this.ctx = new AudioContextClass();
                }
                if (this.ctx.state === 'suspended') {
                    this.ctx.resume();
                }
                const now = this.ctx.currentTime;
                const osc = this.ctx.createOscillator();
                const shimmer = this.ctx.createOscillator();
                const gain = this.ctx.createGain();

                osc.type = 'sine';
                osc.frequency.setValueAtTime(freq, now);

                shimmer.type = 'triangle';
                shimmer.frequency.setValueAtTime(freq * 2, now);

                const shimmerGain = this.ctx.createGain();
                shimmerGain.gain.setValueAtTime(0.015, now);
                shimmerGain.gain.exponentialRampToValueAtTime(0.0001, now + duration * 1.4);

                gain.gain.setValueAtTime(0.001, now);
                gain.gain.linearRampToValueAtTime(0.06, now + 0.02);
                gain.gain.exponentialRampToValueAtTime(0.0001, now + duration * 1.6);

                osc.connect(gain);
                shimmer.connect(shimmerGain);
                shimmerGain.connect(gain);
                gain.connect(this.ctx.destination);

                osc.start(now);
                shimmer.start(now);
                osc.stop(now + duration * 1.7);
                shimmer.stop(now + duration * 1.7);
            },
            start() {
                if (this.isPlaying) return;
                this.isPlaying = true;
                this.updateUI();
                const tick = () => {
                    if (!this.isPlaying) return;
                    const note = this.melody[this.step % this.melody.length];
                    this.playNote(note.f, note.d);
                    this.step++;
                    this.timerId = setTimeout(tick, note.d * 1000);
                };
                tick();
            },
            stop() {
                this.isPlaying = false;
                clearTimeout(this.timerId);
                this.updateUI();
            },
            toggle() {
                if (this.isPlaying) {
                    this.stop();
                } else {
                    this.start();
                }
            },
            updateUI() {
                const label = document.getElementById('music-label');
                if (label) {
                    label.textContent = this.isPlaying ? 'Music: On ✨' : 'Music: Off';
                }
            }
        };

        document.getElementById('music-toggle-btn').addEventListener('click', () => {
            MusicBox.toggle();
        });

        /* ==========================================================================
           PARTICLE ENGINE: SNOWFLAKES, SPARKLES, INTERACTIVE TRAIL & HEART BURSTS
           ========================================================================== */
        const canvas = document.getElementById('particle-canvas');
        const ctx = canvas.getContext('2d');
        let width = canvas.width = window.innerWidth;
        let height = canvas.height = window.innerHeight;

        window.addEventListener('resize', () => {
            width = canvas.width = window.innerWidth;
            height = canvas.height = window.innerHeight;
        });

        const ambientParticles = [];
        const burstParticles = [];
        const AMBIENT_COUNT = Math.min(75, Math.floor((width * height) / 14000));

        class AmbientParticle {
            constructor() {
                this.reset(true);
            }
            reset(initial = false) {
                this.x = Math.random() * width;
                this.y = initial ? Math.random() * height : -10;
                this.isGoldSparkle = Math.random() > 0.55;
                this.radius = this.isGoldSparkle ? (Math.random() * 1.8 + 0.7) : (Math.random() * 2.4 + 0.8);
                this.speedY = Math.random() * 0.55 + 0.2;
                this.speedX = (Math.random() - 0.5) * 0.35;
                this.alpha = Math.random() * 0.55 + 0.2;
                this.twinkleSpeed = Math.random() * 0.02 + 0.008;
                this.phase = Math.random() * Math.PI * 2;
            }
            update() {
                this.y += this.speedY;
                this.x += this.speedX + Math.sin(this.phase) * 0.15;
                this.phase += this.twinkleSpeed;
                if (this.y > height + 10) this.reset(false);
                if (this.x > width + 10) this.x = -10;
                if (this.x < -10) this.x = width + 10;
            }
            draw() {
                const currentAlpha = this.alpha * (0.65 + 0.35 * Math.sin(this.phase));
                ctx.save();
                ctx.beginPath();
                ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
                if (this.isGoldSparkle) {
                    ctx.fillStyle = `rgba(243, 229, 171, ${currentAlpha})`;
                    ctx.shadowBlur = 8;
                    ctx.shadowColor = 'rgba(212, 175, 55, 0.8)';
                } else {
                    ctx.fillStyle = `rgba(255, 250, 245, ${currentAlpha * 0.75})`;
                }
                ctx.fill();
                ctx.restore();
            }
        }

        class BurstParticle {
            constructor(x, y, type, gentle = false) {
                this.x = x;
                this.y = y;
                this.type = type; // 'heart' | 'star' | 'sparkle'
                const angle = Math.random() * Math.PI * 2;
                const speed = gentle ? (Math.random() * 1.8 + 0.5) : (Math.random() * 5.2 + 1.8);
                this.vx = Math.cos(angle) * speed;
                this.vy = Math.sin(angle) * speed - (gentle ? 1.2 : 2.5);
                this.gravity = gentle ? 0.01 : 0.045;
                this.drag = 0.985;
                this.size = gentle ? (Math.random() * 5 + 3) : (Math.random() * 9 + 5);
                this.alpha = 1;
                this.decay = gentle ? (Math.random() * 0.018 + 0.012) : (Math.random() * 0.012 + 0.007);
                this.rotation = Math.random() * Math.PI * 2;
                this.rotSpeed = (Math.random() - 0.5) * 0.06;
                const palette = ['#fff6d1', '#f3e5ab', '#d4af37', '#ff9eb5'];
                this.color = type === 'heart' && Math.random() > 0.45 ? '#f3e5ab' : palette[Math.floor(Math.random() * palette.length)];
            }
            update() {
                this.vx *= this.drag;
                this.vy = this.vy * this.drag + this.gravity;
                this.x += this.vx;
                this.y += this.vy;
                this.rotation += this.rotSpeed;
                this.alpha -= this.decay;
            }
            draw() {
                if (this.alpha <= 0) return;
                ctx.save();
                ctx.translate(this.x, this.y);
                ctx.rotate(this.rotation);
                ctx.globalAlpha = Math.max(0, this.alpha);
                ctx.fillStyle = this.color;
                ctx.shadowBlur = 10;
                ctx.shadowColor = 'rgba(243, 229, 171, 0.75)';

                if (this.type === 'heart') {
                    const s = this.size * 0.55;
                    ctx.beginPath();
                    ctx.moveTo(0, s * 0.4);
                    ctx.bezierCurveTo(-s, -s * 0.5, -s * 1.6, s * 0.6, 0, s * 1.6);
                    ctx.bezierCurveTo(s * 1.6, s * 0.6, s, -s * 0.5, 0, s * 0.4);
                    ctx.fill();
                } else if (this.type === 'star') {
                    const spikes = 4;
                    const outer = this.size * 0.85;
                    const inner = this.size * 0.28;
                    ctx.beginPath();
                    for (let i = 0; i < spikes * 2; i++) {
                        const r = i % 2 === 0 ? outer : inner;
                        const a = (i * Math.PI) / spikes;
                        if (i === 0) ctx.moveTo(Math.cos(a) * r, Math.sin(a) * r);
                        else ctx.lineTo(Math.cos(a) * r, Math.sin(a) * r);
                    }
                    ctx.closePath();
                    ctx.fill();
                } else {
                    ctx.beginPath();
                    ctx.arc(0, 0, this.size * 0.28, 0, Math.PI * 2);
                    ctx.fill();
                }
                ctx.restore();
            }
        }

        for (let i = 0; i < AMBIENT_COUNT; i++) {
            ambientParticles.push(new AmbientParticle());
        }

        function spawnGiftBurst(originX, originY, count = 85) {
            const types = ['heart', 'star', 'sparkle'];
            for (let i = 0; i < count; i++) {
                const chosenType = types[i % types.length];
                burstParticles.push(new BurstParticle(originX, originY, chosenType, false));
            }
        }

        // Subtle Interactive Stardust Trail on Cursor / Touch Move
        let lastTrailTime = 0;
        function spawnTrailSparkle(x, y) {
            const now = Date.now();
            if (now - lastTrailTime < 45) return;
            lastTrailTime = now;
            const type = Math.random() > 0.78 ? 'heart' : 'star';
            burstParticles.push(new BurstParticle(x, y, type, true));
        }

        window.addEventListener('mousemove', (e) => spawnTrailSparkle(e.clientX, e.clientY));
        window.addEventListener('touchmove', (e) => {
            if (e.touches && e.touches[0]) {
                spawnTrailSparkle(e.touches[0].clientX, e.touches[0].clientY);
            }
        }, { passive: true });

        function animateParticles() {
            ctx.clearRect(0, 0, width, height);
            for (const p of ambientParticles) {
                p.update();
                p.draw();
            }
            for (let i = burstParticles.length - 1; i >= 0; i--) {
                burstParticles[i].update();
                burstParticles[i].draw();
                if (burstParticles[i].alpha <= 0) {
                    burstParticles.splice(i, 1);
                }
            }
            requestAnimationFrame(animateParticles);
        }

        /* ==========================================================================
           DOM GENERATION FOR HER PORTRAIT, MESSAGE LINES & POLAROID FRAMES
           ========================================================================== */
        const herPortraitInner = document.getElementById('her-portrait-inner');
        const herNameTag = document.getElementById('her-name-tag');
        const messageContainer = document.getElementById('message-container');
        const polaroidGrid = document.getElementById('polaroid-grid');
        const memoriesSection = document.getElementById('memories-section');

        function buildHerPortraitDOM() {
            herNameTag.textContent = GIFT_CONFIG.herName || "For My Favorite Person";
            herPortraitInner.innerHTML = '';

            if (GIFT_CONFIG.herPhotoUrl && GIFT_CONFIG.herPhotoUrl.trim() !== "") {
                const img = document.createElement('img');
                img.src = GIFT_CONFIG.herPhotoUrl;
                img.alt = GIFT_CONFIG.herName || "My Love";
                img.onerror = () => {
                    herPortraitInner.innerHTML = createHerPlaceholderHTML();
                };
                herPortraitInner.appendChild(img);
            } else {
                herPortraitInner.innerHTML = createHerPlaceholderHTML();
            }
        }

        function createHerPlaceholderHTML() {
            return `
                <div class="her-portrait-placeholder">
                    <svg viewBox="0 0 24 24" fill="currentColor">
                        <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/>
                    </svg>
                    <span>My Love</span>
                </div>
            `;
        }

        function buildMessageDOM() {
            messageContainer.innerHTML = '';
            GIFT_CONFIG.messageLines.forEach((text, index) => {
                const p = document.createElement('p');
                p.className = 'msg-line';
                if (index === 0) p.classList.add('opening-salutation');
                if (index === GIFT_CONFIG.messageLines.length - 1) p.classList.add('closing-signature');
                p.textContent = text;
                messageContainer.appendChild(p);
            });
        }

        function buildPolaroidsDOM() {
            if (!GIFT_CONFIG.showMemories) {
                memoriesSection.style.display = 'none';
                return;
            }
            memoriesSection.style.display = 'block';
            polaroidGrid.innerHTML = '';

            GIFT_CONFIG.memories.forEach((item, index) => {
                const card = document.createElement('div');
                card.className = 'polaroid-card';

                const frame = document.createElement('div');
                frame.className = 'polaroid-photo-frame';

                if (item.imageUrl && item.imageUrl.trim() !== '') {
                    const img = document.createElement('img');
                    img.src = item.imageUrl;
                    img.alt = item.caption || `Memory ${index + 1}`;
                    img.loading = 'lazy';
                    img.onerror = () => {
                        frame.innerHTML = createPlaceholderHTML(item.placeholderText || 'Our Memory');
                    };
                    frame.appendChild(img);
                } else {
                    frame.innerHTML = createPlaceholderHTML(item.placeholderText || 'Our Memory');
                }

                const caption = document.createElement('p');
                caption.className = 'polaroid-caption';
                caption.textContent = item.caption;

                card.appendChild(frame);
                card.appendChild(caption);
                polaroidGrid.appendChild(card);
            });
        }

        function createPlaceholderHTML(label) {
            return `
                <div class="polaroid-placeholder">
                    <svg viewBox="0 0 24 24" fill="currentColor">
                        <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/>
                    </svg>
                    <span>${label}</span>
                </div>
            `;
        }

        /* ==========================================================================
           INTERACTIVE DRAG-AND-DROP PUZZLE & GIFT OPENING SEQUENCE
           ========================================================================== */
        const giftStage = document.getElementById('gift-stage');
        const giftScene = document.getElementById('gift-scene');
        const giftBox = document.getElementById('gift-box');
        const loveToken = document.getElementById('love-token');
        const tokenSlot = document.getElementById('token-slot');
        const dropTargetZone = document.getElementById('drop-target-zone');
        const puzzleInstruction = document.getElementById('puzzle-instruction');
        const dragHintPill = document.getElementById('drag-hint-pill');
        const revealStage = document.getElementById('reveal-stage');
        const herPortraitWrapper = document.getElementById('her-portrait-wrapper');
        const goldenHeartFinale = document.getElementById('golden-heart-finale');
        const replayWrapper = document.getElementById('replay-wrapper');
        const replayBtn = document.getElementById('replay-btn');

        let isOpened = false;
        let isPuzzleSolved = false;
        let isDragging = false;
        let dragOffsetX = 0;
        let dragOffsetY = 0;

        // Gentle nudge if she taps the locked gift box before giving the rose
        giftScene.addEventListener('click', () => {
            if (isPuzzleSolved || isOpened) return;
            giftScene.classList.remove('locked-nudge');
            void giftScene.offsetWidth;
            giftScene.classList.add('locked-nudge');
            puzzleInstruction.textContent = "First drag the rose & love between them to unlock your gift ❤️";
        });

        function isNearTarget(clientX, clientY) {
            const targetRect = dropTargetZone.getBoundingClientRect();
            const tokenRect = loveToken.getBoundingClientRect();

            const targetCenterX = targetRect.left + targetRect.width / 2;
            const targetCenterY = targetRect.top + targetRect.height / 2;

            const tokenCenterX = tokenRect.left + tokenRect.width / 2;
            const tokenCenterY = tokenRect.top + tokenRect.height / 2;

            const distToken = Math.hypot(tokenCenterX - targetCenterX, tokenCenterY - targetCenterY);
            const distPointer = (typeof clientX === 'number' && typeof clientY === 'number')
                ? Math.hypot(clientX - targetCenterX, clientY - targetCenterY)
                : distToken;

            return Math.min(distToken, distPointer) < 75;
        }

        function startDragging(clientX, clientY) {
            if (isPuzzleSolved || isOpened) return;
            isDragging = true;

            const rect = loveToken.getBoundingClientRect();
            dragOffsetX = clientX - rect.left;
            dragOffsetY = clientY - rect.top;

            // Move token to document.body while dragging so backdrop-filter parents never distort fixed coordinates
            document.body.appendChild(loveToken);
            loveToken.classList.add('dragging');
            loveToken.style.position = 'fixed';
            loveToken.style.left = `${rect.left}px`;
            loveToken.style.top = `${rect.top}px`;
            loveToken.style.margin = '0';
        }

        function moveDragging(clientX, clientY) {
            if (!isDragging || isPuzzleSolved) return;

            const newLeft = clientX - dragOffsetX;
            const newTop = clientY - dragOffsetY;

            loveToken.style.left = `${newLeft}px`;
            loveToken.style.top = `${newTop}px`;

            if (isNearTarget(clientX, clientY)) {
                dropTargetZone.classList.add('drag-hover');
            } else {
                dropTargetZone.classList.remove('drag-hover');
            }
        }

        function endDragging(clientX, clientY) {
            if (!isDragging) return;
            isDragging = false;
            loveToken.classList.remove('dragging');
            dropTargetZone.classList.remove('drag-hover');

            if (isNearTarget(clientX, clientY)) {
                snapTokenToTarget();
            } else {
                // Return token cleanly back inside its dock slot
                loveToken.style.position = '';
                loveToken.style.left = '';
                loveToken.style.top = '';
                loveToken.style.margin = '';
                tokenSlot.appendChild(loveToken);
            }
        }

        // Mouse Drag Support
        loveToken.addEventListener('mousedown', (e) => {
            e.preventDefault();
            startDragging(e.clientX, e.clientY);
        });

        window.addEventListener('mousemove', (e) => {
            if (!isDragging) return;
            e.preventDefault();
            moveDragging(e.clientX, e.clientY);
        });

        window.addEventListener('mouseup', (e) => {
            if (!isDragging) return;
            endDragging(e.clientX, e.clientY);
        });

        // Touch Drag Support for Mobile Phones & Tablets
        loveToken.addEventListener('touchstart', (e) => {
            if (e.touches && e.touches[0]) {
                e.preventDefault();
                startDragging(e.touches[0].clientX, e.touches[0].clientY);
            }
        }, { passive: false });

        window.addEventListener('touchmove', (e) => {
            if (!isDragging) return;
            if (e.touches && e.touches[0]) {
                e.preventDefault();
                moveDragging(e.touches[0].clientX, e.touches[0].clientY);
            }
        }, { passive: false });

        window.addEventListener('touchend', (e) => {
            if (!isDragging) return;
            const touch = (e.changedTouches && e.changedTouches[0]) ? e.changedTouches[0] : null;
            endDragging(touch ? touch.clientX : null, touch ? touch.clientY : null);
        });

        // Keyboard Accessibility (Press Enter/Space on the Rose to Deliver It)
        loveToken.addEventListener('keydown', (e) => {
            if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                if (!isPuzzleSolved) snapTokenToTarget();
            }
        });

        function snapTokenToTarget() {
            isPuzzleSolved = true;

            // Start the delicate Christmas music box chimes the exact moment the rose reaches its place
            MusicBox.start();

            // Place token neatly inside the target drop zone
            loveToken.style.position = 'relative';
            loveToken.style.left = '0';
            loveToken.style.top = '0';
            loveToken.style.margin = '0';
            loveToken.classList.add('placed');
            dropTargetZone.appendChild(loveToken);
            dropTargetZone.classList.add('completed');

            puzzleInstruction.textContent = "Love delivered! Unlocking your Christmas surprise... ✨";
            dragHintPill.style.opacity = '0';

            const targetRect = dropTargetZone.getBoundingClientRect();
            spawnGiftBurst(targetRect.left + targetRect.width / 2, targetRect.top + targetRect.height / 2, 36);

            // Smoothly trigger the Christmas gift box opening sequence
            setTimeout(() => {
                triggerGiftOpening();
            }, 650);
        }

        function triggerGiftOpening() {
            if (isOpened) return;
            isOpened = true;

            // Step 1: Gentle shaking anticipation
            giftBox.classList.add('shaking');

            // Step 2: Lid opens & golden glow bursts out
            setTimeout(() => {
                giftBox.classList.remove('shaking');
                giftBox.classList.add('opened');
                giftScene.classList.add('opened');

                const rect = giftBox.getBoundingClientRect();
                const centerX = rect.left + rect.width / 2;
                const centerY = rect.top + rect.height / 2;
                spawnGiftBurst(centerX, centerY, 95);
            }, 720);

            // Step 3: Transition smoothly into the romantic letter & portrait screen
            setTimeout(() => {
                giftStage.classList.add('hidden');
                revealStage.classList.add('visible');

                setTimeout(() => {
                    herPortraitWrapper.classList.add('revealed');
                }, 150);

                const lines = document.querySelectorAll('.msg-line');
                lines.forEach((line, idx) => {
                    setTimeout(() => {
                        line.classList.add('revealed');
                    }, 550 + idx * 800);
                });

                const totalMessageDelay = 550 + lines.length * 800;

                setTimeout(() => {
                    goldenHeartFinale.classList.add('revealed');
                }, totalMessageDelay + 250);

                setTimeout(() => {
                    if (GIFT_CONFIG.showMemories) {
                        memoriesSection.classList.add('revealed');
                    }
                    replayWrapper.classList.add('revealed');
                }, totalMessageDelay + 850);

            }, 1900);
        }

        // Allow re-experiencing the gift opening
        replayBtn.addEventListener('click', () => {
            isOpened = false;
            isPuzzleSolved = false;
            isDragging = false;

            // Reset love token back into its starting dock slot
            loveToken.classList.remove('placed', 'dragging');
            loveToken.style.position = '';
            loveToken.style.left = '';
            loveToken.style.top = '';
            loveToken.style.margin = '';
            tokenSlot.appendChild(loveToken);

            dropTargetZone.classList.remove('completed', 'drag-hover');
            puzzleInstruction.textContent = "Drag the rose & love to his hand to give it to her ❤️";
            dragHintPill.style.opacity = '1';

            revealStage.classList.remove('visible');
            herPortraitWrapper.classList.remove('revealed');
            goldenHeartFinale.classList.remove('revealed');
            memoriesSection.classList.remove('revealed');
            replayWrapper.classList.remove('revealed');
            document.querySelectorAll('.msg-line').forEach(line => line.classList.remove('revealed'));

            setTimeout(() => {
                giftBox.classList.remove('opened', 'shaking');
                giftScene.classList.remove('opened');
                giftStage.classList.remove('hidden');
                window.scrollTo({ top: 0, behavior: 'smooth' });
            }, 400);
        });

        // Initialize Everything Safely on Window Load
        window.onload = function () {
            buildHerPortraitDOM();
            buildMessageDOM();
            buildPolaroidsDOM();
            animateParticles();
        };
