"use strict";

document.addEventListener("DOMContentLoaded", () => {
    const scenes = [...document.querySelectorAll("[data-scene]")];
    const sceneLinks = [...document.querySelectorAll("[data-scene-link]")];
    const nextSceneButtons = [...document.querySelectorAll("[data-next-scene]")];
    const menuButton = document.querySelector(".menu-button");
    const navigation = document.querySelector(".scene-navigation");
    const snowCanvases = [...document.querySelectorAll("[data-snow-canvas]")];
    const starfield = document.querySelector("[data-starfield]");
    const forest = document.querySelector("[data-forest]");
    const treeLights = document.querySelector("[data-tree-lights]");
    const wishesParticles = document.querySelector("[data-wishes-particles]");
    const wishesTreeLights = document.querySelector("[data-wishes-tree-lights]");
    const memoriesStars = document.querySelector("[data-memories-stars]");
    const memoriesMagic = document.querySelector("[data-memories-magic]");
    const memoriesTreeLights = document.querySelector("[data-memories-tree-lights]");
    const finaleStars = document.querySelector("[data-finale-stars]");
    const finaleParticles = document.querySelector("[data-finale-particles]");
    const finaleFireworksCanvas = document.querySelector("[data-finale-fireworks]");
    const finaleSurpriseButton = document.querySelector("[data-finale-surprise]");

    if (!scenes.length) {
        return;
    }

    const createStars = () => {
        if (!starfield) {
            return;
        }

        const fragment = document.createDocumentFragment();
        const starCount = window.innerWidth < 768 ? 16 : 28;

        for (let index = 0; index < starCount; index += 1) {
            const star = document.createElement("span");
            star.className = "star";
            star.style.left = `${Math.random() * 100}%`;
            star.style.top = `${Math.random() * 72}%`;
            star.style.setProperty("--star-size", `${1 + Math.random() * 2.2}px`);
            star.style.setProperty("--star-delay", `${-Math.random() * 5}s`);
            star.style.setProperty("--star-duration", `${2.2 + Math.random() * 3.8}s`);
            fragment.appendChild(star);
        }

        starfield.appendChild(fragment);
    };

    const createForest = () => {
        if (!forest) {
            return;
        }

        const fragment = document.createDocumentFragment();
        const pineCount = window.innerWidth < 768 ? 10 : 18;

        for (let index = 0; index < pineCount; index += 1) {
            const pine = document.createElement("span");
            const width = 5 + Math.random() * 11;
            const height = 32 + Math.random() * 52;
            const left = (index / (pineCount - 1)) * 100 - width / 2;

            pine.className = "forest-pine";
            pine.style.setProperty("--pine-left", `${left}%`);
            pine.style.setProperty("--pine-width", `${width}%`);
            pine.style.setProperty("--pine-height", `${height}%`);
            pine.style.setProperty("--pine-opacity", `${0.26 + Math.random() * 0.54}`);
            pine.style.setProperty("--pine-blur", `${Math.random() * 2.2}px`);
            fragment.appendChild(pine);
        }

        forest.appendChild(fragment);
    };

    const createTreeLights = () => {
        if (!treeLights) {
            return;
        }

        const namespace = "http://www.w3.org/2000/svg";
        const fragment = document.createDocumentFragment();
        const lightCount = window.innerWidth < 768 ? 46 : 66;

        for (let index = 0; index < lightCount; index += 1) {
            const y = 112 + Math.random() * 485;
            const treeHalfWidth = 24 + (y - 92) * 0.37;
            const x = 260 + (Math.random() * 2 - 1) * treeHalfWidth;
            const light = document.createElementNS(namespace, "circle");
            const warmColor = Math.random() > 0.25 ? "#f5d77d" : "#fff7d2";

            light.setAttribute("class", "tree-light");
            light.setAttribute("cx", x.toFixed(1));
            light.setAttribute("cy", y.toFixed(1));
            light.setAttribute("r", `${1.8 + Math.random() * 2.2}`);
            light.setAttribute("fill", warmColor);
            light.style.setProperty("--light-delay", `${-Math.random() * 4}s`);
            light.style.setProperty("--light-duration", `${1.8 + Math.random() * 3.2}s`);
            fragment.appendChild(light);
        }

        treeLights.appendChild(fragment);
    };

    const createWishesTreeLights = () => {
        if (!wishesTreeLights) {
            return;
        }

        const namespace = "http://www.w3.org/2000/svg";
        const fragment = document.createDocumentFragment();
        const lightCount = window.innerWidth < 768 ? 42 : 62;

        for (let index = 0; index < lightCount; index += 1) {
            const y = 122 + Math.random() * 510;
            const halfWidth = 28 + (y - 95) * 0.39;
            const x = 310 + (Math.random() * 2 - 1) * halfWidth;
            const light = document.createElementNS(namespace, "circle");

            light.setAttribute("class", "wishes-tree-light");
            light.setAttribute("cx", x.toFixed(1));
            light.setAttribute("cy", y.toFixed(1));
            light.setAttribute("r", `${1.8 + Math.random() * 2.1}`);
            light.setAttribute("fill", Math.random() > 0.22 ? "#f7d77f" : "#fff8dc");
            light.style.setProperty("--light-delay", `${-Math.random() * 4}s`);
            light.style.setProperty("--light-duration", `${1.8 + Math.random() * 3.2}s`);
            fragment.appendChild(light);
        }

        wishesTreeLights.appendChild(fragment);
    };

    const createWishesParticles = () => {
        if (!wishesParticles) {
            return;
        }

        const fragment = document.createDocumentFragment();
        const particleCount = window.innerWidth < 768 ? 12 : 22;

        for (let index = 0; index < particleCount; index += 1) {
            const particle = document.createElement("span");
            particle.className = "gold-particle";
            particle.style.left = `${Math.random() * 100}%`;
            particle.style.setProperty("--particle-size", `${2 + Math.random() * 4}px`);
            particle.style.setProperty("--particle-duration", `${7 + Math.random() * 9}s`);
            particle.style.setProperty("--particle-delay", `${-Math.random() * 12}s`);
            particle.style.setProperty("--particle-drift", `${-35 + Math.random() * 70}px`);
            fragment.appendChild(particle);
        }

        wishesParticles.appendChild(fragment);
    };

    const createMemoriesStars = () => {
        if (!memoriesStars) {
            return;
        }

        const fragment = document.createDocumentFragment();
        const starCount = window.innerWidth < 768 ? 18 : 32;

        for (let index = 0; index < starCount; index += 1) {
            const star = document.createElement("span");
            star.className = "memories-star";
            star.style.left = `${Math.random() * 100}%`;
            star.style.top = `${Math.random() * 78}%`;
            star.style.setProperty("--star-size", `${1 + Math.random() * 3.2}px`);
            star.style.setProperty("--star-duration", `${2.4 + Math.random() * 3.6}s`);
            star.style.setProperty("--star-delay", `${-Math.random() * 5}s`);
            fragment.appendChild(star);
        }

        memoriesStars.appendChild(fragment);
    };

    const createMemoriesMagic = () => {
        if (!memoriesMagic) {
            return;
        }

        const fragment = document.createDocumentFragment();
        const particleCount = window.innerWidth < 768 ? 16 : 28;

        for (let index = 0; index < particleCount; index += 1) {
            const particle = document.createElement("span");
            particle.className = "memories-magic__particle";
            particle.style.left = `${Math.random() * 100}%`;
            particle.style.setProperty("--particle-size", `${2 + Math.random() * 4}px`);
            particle.style.setProperty("--particle-duration", `${8 + Math.random() * 10}s`);
            particle.style.setProperty("--particle-delay", `${-Math.random() * 14}s`);
            particle.style.setProperty("--particle-drift", `${-45 + Math.random() * 90}px`);
            fragment.appendChild(particle);
        }

        memoriesMagic.appendChild(fragment);
    };

    const createMemoriesTreeLights = () => {
        if (!memoriesTreeLights) {
            return;
        }

        const namespace = "http://www.w3.org/2000/svg";
        const fragment = document.createDocumentFragment();
        const lightCount = window.innerWidth < 768 ? 52 : 84;

        for (let index = 0; index < lightCount; index += 1) {
            const y = 142 + Math.random() * 600;
            const halfWidth = 24 + (y - 100) * 0.42;
            const x = 340 + (Math.random() * 2 - 1) * halfWidth;
            const light = document.createElementNS(namespace, "circle");

            light.setAttribute("class", "memories-tree__light");
            light.setAttribute("cx", x.toFixed(1));
            light.setAttribute("cy", y.toFixed(1));
            light.setAttribute("r", `${1.8 + Math.random() * 2.4}`);
            light.setAttribute("fill", Math.random() > 0.23 ? "#f7da83" : "#fff8dc");
            light.style.setProperty("--light-delay", `${-Math.random() * 4}s`);
            light.style.setProperty("--light-duration", `${1.7 + Math.random() * 3.2}s`);
            fragment.appendChild(light);
        }

        memoriesTreeLights.appendChild(fragment);
    };

    const createFinaleStars = () => {
        if (!finaleStars) {
            return;
        }

        const fragment = document.createDocumentFragment();
        const starCount = window.innerWidth < 768 ? 34 : 72;

        for (let index = 0; index < starCount; index += 1) {
            const star = document.createElement("span");
            star.className = "finale-star-dot";
            star.style.setProperty("--star-left", `${Math.random() * 100}%`);
            star.style.setProperty("--star-top", `${Math.random() * 78}%`);
            star.style.setProperty("--star-size", `${1 + Math.random() * 3.2}px`);
            star.style.setProperty("--star-duration", `${2.2 + Math.random() * 3.8}s`);
            star.style.setProperty("--star-delay", `${-Math.random() * 5}s`);
            fragment.appendChild(star);
        }

        finaleStars.appendChild(fragment);
    };

    const createFinaleParticles = () => {
        if (!finaleParticles) {
            return;
        }

        const fragment = document.createDocumentFragment();
        const particleCount = window.innerWidth < 768 ? 22 : 42;

        for (let index = 0; index < particleCount; index += 1) {
            const particle = document.createElement("span");
            particle.className = "finale-particle";
            particle.style.setProperty("--particle-left", `${Math.random() * 100}%`);
            particle.style.setProperty("--particle-size", `${2 + Math.random() * 4}px`);
            particle.style.setProperty("--particle-duration", `${9 + Math.random() * 10}s`);
            particle.style.setProperty("--particle-delay", `${-Math.random() * 18}s`);
            particle.style.setProperty("--particle-drift", `${-70 + Math.random() * 140}px`);
            fragment.appendChild(particle);
        }

        finaleParticles.appendChild(fragment);
    };

    let finaleAudioContext = null;

    const playFireworkSound = () => {
        const AudioContextClass = window.AudioContext || window.webkitAudioContext;
        if (!AudioContextClass) {
            console.warn("Web Audio API недоступен в этом браузере.");
            return;
        }

        if (!finaleAudioContext) {
            finaleAudioContext = new AudioContextClass();
        }

        if (finaleAudioContext.state === "suspended") {
            finaleAudioContext.resume().catch((error) => {
                console.warn("Не удалось включить звуковой эффект салюта.", error);
            });
        }

        const duration = 0.42;
        const sampleRate = finaleAudioContext.sampleRate;
        const buffer = finaleAudioContext.createBuffer(1, sampleRate * duration, sampleRate);
        const data = buffer.getChannelData(0);

        for (let index = 0; index < data.length; index += 1) {
            const envelope = 1 - index / data.length;
            data[index] = (Math.random() * 2 - 1) * envelope * envelope;
        }

        const source = finaleAudioContext.createBufferSource();
        const filter = finaleAudioContext.createBiquadFilter();
        const gain = finaleAudioContext.createGain();
        const now = finaleAudioContext.currentTime;

        source.buffer = buffer;
        filter.type = "lowpass";
        filter.frequency.setValueAtTime(1100, now);
        filter.frequency.exponentialRampToValueAtTime(180, now + duration);
        gain.gain.setValueAtTime(0.2, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + duration);

        source.connect(filter);
        filter.connect(gain);
        gain.connect(finaleAudioContext.destination);
        source.start(now);
    };

    const createFireworks = (canvas) => {
        if (!canvas) {
            return null;
        }

        const context = canvas.getContext("2d");
        if (!context) {
            return null;
        }

        let width = 0;
        let height = 0;
        let particles = [];
        let animationFrame = 0;
        let running = false;
        let lastTime = 0;
        let nextBurst = 0;

        const resize = () => {
            const bounds = canvas.getBoundingClientRect();
            const ratio = Math.min(window.devicePixelRatio || 1, 1.5);
            width = bounds.width;
            height = bounds.height;
            canvas.width = Math.round(width * ratio);
            canvas.height = Math.round(height * ratio);
            context.setTransform(ratio, 0, 0, ratio, 0, 0);
        };

        const burst = (withSound = false) => {
            const centerX = width * (0.18 + Math.random() * 0.64);
            const centerY = height * (0.12 + Math.random() * 0.38);
            const count = window.innerWidth < 768 ? 42 : 68;

            const palette = [
                { hue: 43, saturation: 96, lightness: 72 },
                { hue: 0, saturation: 92, lightness: 65 },
                { hue: 210, saturation: 94, lightness: 68 },
                { hue: 0, saturation: 0, lightness: 96 }
            ];

            for (let index = 0; index < count; index += 1) {
                const angle = (Math.PI * 2 * index) / count + Math.random() * 0.12;
                const speed = 0.65 + Math.random() * 2.4;
                const color = palette[index % palette.length];
                particles.push({
                    x: centerX,
                    y: centerY,
                    vx: Math.cos(angle) * speed,
                    vy: Math.sin(angle) * speed,
                    life: 1,
                    decay: 0.007 + Math.random() * 0.009,
                    radius: 1 + Math.random() * 2.2,
                    color,
                    previousX: centerX,
                    previousY: centerY
                });
            }

            if (withSound) {
                playFireworkSound();
            }
        };

        const draw = (time) => {
            context.clearRect(0, 0, width, height);
            const delta = Math.min((time - lastTime) / 16.67, 2);
            lastTime = time;

            if (time >= nextBurst) {
                burst(true);
                nextBurst = time + 1800 + Math.random() * 1300;
            }

            particles = particles.filter((particle) => {
                particle.previousX = particle.x;
                particle.previousY = particle.y;
                particle.x += particle.vx * delta;
                particle.y += particle.vy * delta;
                particle.vy += 0.018 * delta;
                particle.vx *= 0.992;
                particle.life -= particle.decay * delta;

                if (particle.life <= 0) {
                    return false;
                }

                context.beginPath();
                context.moveTo(particle.previousX, particle.previousY);
                context.lineTo(particle.x, particle.y);
                context.strokeStyle = `hsla(${particle.color.hue}, ${particle.color.saturation}%, ${particle.color.lightness}%, ${particle.life})`;
                context.lineWidth = particle.radius * 0.75;
                context.shadowColor = `hsla(${particle.color.hue}, ${particle.color.saturation}%, ${particle.color.lightness}%, ${particle.life})`;
                context.shadowBlur = 9;
                context.stroke();
                return true;
            });

            context.shadowBlur = 0;
            if (running) {
                animationFrame = requestAnimationFrame(draw);
            }
        };

        const start = (withSound = false) => {
            if (running || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
                return;
            }

            resize();
            running = true;
            lastTime = performance.now();
            nextBurst = lastTime + 1800;
            burst(withSound);
            animationFrame = requestAnimationFrame(draw);
        };

        const stop = () => {
            running = false;
            particles = [];
            cancelAnimationFrame(animationFrame);
            context.clearRect(0, 0, width, height);
        };

        resize();
        window.addEventListener("resize", resize);
        return { start, stop };
    };

    const createSnowfall = (canvas) => {
        if (!canvas) {
            return null;
        }

        const context = canvas.getContext("2d");
        if (!context) {
            return null;
        }

        let width = 0;
        let height = 0;
        let flakes = [];
        let animationFrame = 0;
        let running = false;

        const resize = () => {
            const bounds = canvas.getBoundingClientRect();
            const ratio = Math.min(window.devicePixelRatio || 1, 1.5);
            width = bounds.width;
            height = bounds.height;
            canvas.width = Math.round(width * ratio);
            canvas.height = Math.round(height * ratio);
            context.setTransform(ratio, 0, 0, ratio, 0, 0);

            const isMemories = canvas.dataset.snowScene === "memories";
            const isFinale = canvas.dataset.snowScene === "finale";
            const flakeCount = isMemories
                ? (window.innerWidth < 768 ? 58 : 118)
                : isFinale
                    ? (window.innerWidth < 768 ? 64 : 112)
                    : (window.innerWidth < 768 ? 52 : 96);
            flakes = Array.from({ length: flakeCount }, () => ({
                x: Math.random() * width,
                y: Math.random() * height,
                radius: isMemories
                    ? 0.75 + Math.random() * 4.25
                    : 0.7 + Math.random() * 2.3,
                speed: isMemories
                    ? 0.12 + Math.random() * 0.42
                    : isFinale
                        ? 0.05 + Math.random() * 0.16
                        : 0.08 + Math.random() * 0.26,
                drift: isMemories
                    ? -0.32 + Math.random() * 0.64
                    : -0.18 + Math.random() * 0.36,
                opacity: isMemories
                    ? 0.3 + Math.random() * 0.65
                    : 0.22 + Math.random() * 0.58
            }));
        };

        const draw = () => {
            context.clearRect(0, 0, width, height);

            flakes.forEach((flake) => {
                flake.y += flake.speed;
                flake.x += flake.drift;

                if (flake.y > height + 5) {
                    flake.y = -5;
                    flake.x = Math.random() * width;
                }

                if (flake.x > width + 5) {
                    flake.x = -5;
                } else if (flake.x < -5) {
                    flake.x = width + 5;
                }

                context.beginPath();
                context.arc(flake.x, flake.y, flake.radius, 0, Math.PI * 2);
                context.fillStyle = `rgba(240, 248, 246, ${flake.opacity})`;
                context.fill();
            });

            if (running) {
                animationFrame = requestAnimationFrame(draw);
            }
        };

        const start = () => {
            if (running || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
                return;
            }

            resize();
            running = true;
            draw();
        };

        const stop = () => {
            running = false;
            cancelAnimationFrame(animationFrame);
        };

        resize();
        window.addEventListener("resize", resize);

        return { start, stop };
    };

    const snowSystems = new Map(
        snowCanvases.map((canvas) => [
            canvas.dataset.snowScene || "welcome",
            createSnowfall(canvas)
        ])
    );
    const finaleFireworks = createFireworks(finaleFireworksCanvas);
    createStars();
    createForest();
    createTreeLights();
    createWishesTreeLights();
    createWishesParticles();
    createMemoriesStars();
    createMemoriesMagic();
    createMemoriesTreeLights();
    createFinaleStars();
    createFinaleParticles();

    const setActiveScene = (sceneName, updateHash = true) => {
        const targetScene = scenes.find((scene) => scene.dataset.scene === sceneName);

        if (!targetScene) {
            return;
        }

        scenes.forEach((scene) => {
            const isActive = scene === targetScene;
            scene.hidden = !isActive;
            scene.classList.toggle("is-active", isActive);
            scene.setAttribute("aria-hidden", String(!isActive));
        });

        sceneLinks.forEach((link) => {
            const isActive = link.dataset.sceneLink === sceneName;
            link.classList.toggle("is-active", isActive);

            if (isActive) {
                link.setAttribute("aria-current", "page");
            } else {
                link.removeAttribute("aria-current");
            }
        });

        if (updateHash) {
            history.replaceState(null, "", `#${sceneName}`);
        }

        snowSystems.forEach((system, scene) => {
            if (scene === sceneName) {
                system?.start();
            } else {
                system?.stop();
            }
        });

        finaleFireworks?.stop();

        targetScene.querySelector("h1, h2")?.focus({ preventScroll: true });
        const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        window.scrollTo({ top: 0, behavior: prefersReducedMotion ? "auto" : "smooth" });
    };

    const closeMenu = () => {
        navigation?.classList.remove("is-open");
        menuButton?.setAttribute("aria-expanded", "false");
    };

    sceneLinks.forEach((link) => {
        link.addEventListener("click", (event) => {
            event.preventDefault();
            setActiveScene(link.dataset.sceneLink);
            closeMenu();
        });
    });

    nextSceneButtons.forEach((button) => {
        button.addEventListener("click", () => {
            setActiveScene(button.dataset.nextScene);
        });

        finaleSurpriseButton?.addEventListener("click", () => {
            const finaleScene = document.querySelector('[data-scene="finale"]');
            if (!finaleScene || finaleScene.classList.contains("is-surprise")) {
                return;
            }

            finaleScene.classList.add("is-surprise");
            document.body.classList.add("is-finale-surprise");
            finaleSurpriseButton.disabled = true;

            window.setTimeout(() => {
                finaleScene.classList.add("is-revealed");
                finaleFireworks?.start(true);
            }, 950);
        });
    });

    menuButton?.addEventListener("click", () => {
        const isOpen = navigation?.classList.toggle("is-open") ?? false;
        menuButton.setAttribute("aria-expanded", String(isOpen));
    });

    document.addEventListener("keydown", (event) => {
        if (event.key === "Escape") {
            closeMenu();
        }
    });

    document.addEventListener("visibilitychange", () => {
        if (document.hidden) {
            snowSystems.forEach((system) => system?.stop());
        } else {
            const activeScene = scenes.find((scene) => !scene.hidden);
            if (activeScene) {
                snowSystems.get(activeScene.dataset.scene)?.start();
            }
        }
    });

    const initialScene = window.location.hash.slice(1);
    const validInitialScene = scenes.some((scene) => scene.dataset.scene === initialScene);
    setActiveScene(validInitialScene ? initialScene : "welcome", false);
});
