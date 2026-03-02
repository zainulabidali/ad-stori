/**
 * Ad Story — three-hero.js
 * Lazy-loads Three.js and renders a 3D animated signboard-inspired
 * abstract model as the hero background.
 *
 * Model: Abstract planar board geometry + floating frame rings
 * - Represents a signboard / advertising panel
 * - Purple gradient lighting
 * - Subtle slow rotation
 * - Optimised for mobile (FPS cap, lower pixel ratio)
 * - Lazy loaded via requestIdleCallback
 */

'use strict';

(function initThreeHero() {
    const canvas = document.getElementById('hero-canvas');
    if (!canvas) return;

    const load = () => loadThree();

    if ('requestIdleCallback' in window) {
        requestIdleCallback(load, { timeout: 2200 });
    } else {
        setTimeout(load, 900);
    }

    function loadThree() {
        const script = document.createElement('script');
        script.src = 'https://cdnjs.cloudflare.com/ajax/libs/three.js/r134/three.min.js';
        script.crossOrigin = 'anonymous';
        script.onload = initScene;
        script.onerror = () => { };
        document.head.appendChild(script);
    }

    function initScene() {
        if (typeof THREE === 'undefined') return;

        const isMobile = window.innerWidth < 768;

        /* ── Renderer ─────────────────────────────────── */
        const renderer = new THREE.WebGLRenderer({
            canvas,
            antialias: !isMobile,
            alpha: true,
        });
        renderer.setPixelRatio(Math.min(window.devicePixelRatio, isMobile ? 1.4 : 2));
        renderer.setSize(canvas.clientWidth, canvas.clientHeight);
        renderer.setClearColor(0x000000, 0);

        /* ── Scene & Camera ───────────────────────────── */
        const scene = new THREE.Scene();
        const camera = new THREE.PerspectiveCamera(
            50,
            canvas.clientWidth / canvas.clientHeight,
            0.1,
            100
        );
        camera.position.set(0, 0, 5.5);

        /* ── Group ────────────────────────────────────── */
        const group = new THREE.Group();
        group.position.set(isMobile ? 0 : 1.8, 0, 0);
        scene.add(group);

        /* ── Main Board (signboard panel) ─────────────── */
        const boardGeo = new THREE.BoxGeometry(
            isMobile ? 2.4 : 2.8,
            isMobile ? 1.5 : 1.75,
            isMobile ? 0.1 : 0.12
        );
        const boardMat = new THREE.MeshPhongMaterial({
            color: 0x8040F0,
            emissive: 0x2D0F8A,
            emissiveIntensity: 0.28,
            specular: 0xDDB8FF,
            shininess: 80,
            transparent: true,
            opacity: 0.92,
        });
        const board = new THREE.Mesh(boardGeo, boardMat);
        group.add(board);

        /* ── Border Frame ─────────────────────────────── */
        const frameMat = new THREE.MeshPhongMaterial({
            color: 0xC090FF,
            emissive: 0x5020A0,
            emissiveIntensity: 0.3,
            specular: 0xFFFFFF,
            shininess: 120,
        });

        // Top edge
        const edgeH = new THREE.BoxGeometry(isMobile ? 2.66 : 3.1, 0.08, 0.2);
        const topEdge = new THREE.Mesh(edgeH, frameMat);
        const botEdge = new THREE.Mesh(edgeH, frameMat);
        topEdge.position.y = (isMobile ? 1.5 : 1.75) / 2 + 0.04;
        botEdge.position.y = -(isMobile ? 1.5 : 1.75) / 2 - 0.04;
        group.add(topEdge, botEdge);

        // Side edges
        const edgeV = new THREE.BoxGeometry(0.08, isMobile ? 1.66 : 1.93, 0.2);
        const leftEdge = new THREE.Mesh(edgeV, frameMat);
        const rightEdge = new THREE.Mesh(edgeV, frameMat);
        leftEdge.position.x = -(isMobile ? 2.4 : 2.8) / 2 - 0.04;
        rightEdge.position.x = (isMobile ? 2.4 : 2.8) / 2 + 0.04;
        group.add(leftEdge, rightEdge);

        /* ── Pole / Stand ─────────────────────────────── */
        const poleGeo = new THREE.CylinderGeometry(0.04, 0.04, 1.4, 8);
        const poleMat = new THREE.MeshPhongMaterial({ color: 0x9060D0, emissive: 0x3D1A8A, shininess: 60 });
        const pole = new THREE.Mesh(poleGeo, poleMat);
        pole.position.y = -(isMobile ? 1.5 : 1.75) / 2 - 0.74;
        group.add(pole);

        /* ── Floating Ring Accents ────────────────────── */
        if (!isMobile) {
            const ringMat = new THREE.MeshPhongMaterial({
                color: 0xB080FF,
                emissive: 0x4A1FA8,
                transparent: true,
                opacity: 0.5,
                wireframe: false,
            });
            [-1.8, 1.8].forEach((xPos, i) => {
                const ring = new THREE.Mesh(new THREE.TorusGeometry(0.35, 0.04, 8, 32), ringMat);
                ring.position.set(xPos, (i === 0 ? 1 : -1) * 0.6, -0.4);
                ring.rotation.x = Math.PI / 6;
                scene.add(ring);
                ring.userData.floatSpeed = 0.6 + i * 0.3;
                ring.userData.floatOffset = i * Math.PI;
            });
        }

        /* ── Lighting ─────────────────────────────────── */
        scene.add(new THREE.AmbientLight(0x4B1FA8, 0.85));

        const key = new THREE.DirectionalLight(0xC4A0FF, 1.9);
        key.position.set(3, 4, 5);
        scene.add(key);

        const fill = new THREE.DirectionalLight(0x7B3FE4, 1.0);
        fill.position.set(-4, -2, 2);
        scene.add(fill);

        const rim = new THREE.DirectionalLight(0xEDE5FF, 0.55);
        rim.position.set(0, -4, -4);
        scene.add(rim);

        /* ── Resize Handler ───────────────────────────── */
        const resizeObs = new ResizeObserver(() => {
            const w = canvas.clientWidth;
            const h = canvas.clientHeight;
            camera.aspect = w / h;
            camera.updateProjectionMatrix();
            renderer.setSize(w, h);
        });
        resizeObs.observe(canvas);

        /* ── Render Loop ──────────────────────────────── */
        let frameId = null;
        let lastT = 0;
        const FPS = isMobile ? 30 : 60;
        const INTER = 1000 / FPS;

        const ringMeshes = scene.children.filter(c => c.geometry && c.geometry.type === 'TorusGeometry');

        const animate = (time) => {
            frameId = requestAnimationFrame(animate);
            if (time - lastT < INTER) return;
            lastT = time;

            const t = time * 0.001;

            // Board subtle sway
            group.rotation.y = Math.sin(t * 0.35) * 0.18;
            group.rotation.x = Math.sin(t * 0.22) * 0.06;
            group.position.y = Math.sin(t * 0.45) * 0.08;

            // Rings drift
            ringMeshes.forEach(ring => {
                ring.rotation.z += 0.008;
                ring.position.y += Math.sin(t * ring.userData.floatSpeed + ring.userData.floatOffset) * 0.002;
            });

            renderer.render(scene, camera);
        };

        animate(0);

        /* ── Pause on hidden tab ──────────────────────── */
        document.addEventListener('visibilitychange', () => {
            if (document.hidden) {
                cancelAnimationFrame(frameId);
            } else {
                animate(performance.now());
            }
        });

        /* ── Cleanup ──────────────────────────────────── */
        window.addEventListener('beforeunload', () => {
            cancelAnimationFrame(frameId);
            resizeObs.disconnect();
            renderer.dispose();
        });
    }
})();
