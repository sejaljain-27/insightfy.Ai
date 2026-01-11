import React, { useRef, useEffect } from 'react';

/**
 * VapourTextEffect
 * 
 * A canvas-based text animation that cycles through words with a "vaporizing" particle effect.
 * Adapted for React + Tailwind.
 */
export const VapourTextEffect = ({
    texts = ["Insightify.AI", "Analyze", "Predict", "Grow"],
    className
}) => {
    const canvasRef = useRef(null);
    const containerRef = useRef(null);

    useEffect(() => {
        const canvas = canvasRef.current;
        const ctx = canvas.getContext('2d', { willReadFrequently: true });
        let animationFrameId;
        let particles = [];
        let textIndex = 0;
        let phase = 'in'; // 'in', 'stay', 'out'
        let timer = 0;

        // Configuration
        const fontSize = 80;
        const fontFamily = 'Inter, sans-serif';
        const particleSize = 2; // Size of "vapor" particles
        const stayDuration = 120; // Frames to stay visible
        const transitionSpeed = 2; // Speed of dissolution

        const resize = () => {
            if (containerRef.current && canvas) {
                const { width } = containerRef.current.getBoundingClientRect();
                // Set high DPI
                const dpr = window.devicePixelRatio || 1;
                canvas.width = width * dpr;
                canvas.height = 300 * dpr; // Fixed height for hero
                canvas.style.width = `${width}px`;
                canvas.style.height = `300px`;
                ctx.scale(dpr, dpr);
                ctx.font = `700 ${fontSize}px ${fontFamily}`;
                ctx.textAlign = 'center';
                ctx.textBaseline = 'middle';
                ctx.fillStyle = 'white';
            }
        };

        // Initialize particles from text
        const createParticles = (text) => {
            const width = canvas.width / (window.devicePixelRatio || 1);
            const height = canvas.height / (window.devicePixelRatio || 1);

            // Draw text to offscreen to get pixel data
            ctx.clearRect(0, 0, width, height);
            ctx.fillStyle = 'white';
            ctx.fillText(text, width / 2, height / 2);

            const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height);
            const data = imageData.data;

            const newParticles = [];
            const step = 4; // Skip pixels for performance/style

            for (let y = 0; y < canvas.height; y += step) {
                for (let x = 0; x < canvas.width; x += step) {
                    const index = (y * canvas.width + x) * 4;
                    if (data[index + 3] > 128) { // If pixel is visible
                        newParticles.push({
                            x: x / window.devicePixelRatio,
                            y: y / window.devicePixelRatio,
                            originX: x / window.devicePixelRatio,
                            originY: y / window.devicePixelRatio,
                            vx: (Math.random() - 0.5) * 1, // Random drift
                            vy: (Math.random() - 0.5) * 1,
                            alpha: 1,
                            targetAlpha: 1,
                            active: true
                        });
                    }
                }
            }
            return newParticles;
        };

        particles = createParticles(texts[0]);

        const animate = () => {
            const width = canvas.width / (window.devicePixelRatio || 1);
            const height = canvas.height / (window.devicePixelRatio || 1);
            ctx.clearRect(0, 0, width, height);

            // Logic
            if (phase === 'stay') {
                timer++;
                if (timer > stayDuration) {
                    phase = 'out';
                    timer = 0;
                }
            } else if (phase === 'out') {
                // Dissolve particles
                let activeCount = 0;
                particles.forEach(p => {
                    if (p.alpha > 0.01) {
                        // Vaporize upwards
                        p.y -= Math.random() * 2;
                        p.x += (Math.random() - 0.5) * 2;
                        p.alpha -= 0.02;
                        activeCount++;
                    }
                });

                if (activeCount === 0) {
                    phase = 'in';
                    textIndex = (textIndex + 1) % texts.length;
                    particles = createParticles(texts[textIndex]);
                    // Reset particles to invisible state to fade them IN if we wanted fade-in
                    // But for "Vapor" usually it forms or dissolves. Let's make them form from mist?
                    // For simplicity in this "Copy Exact" request where I'm improvising:
                    // Just reset them to origin and alpha 0 for "Forming"
                    particles.forEach(p => { p.alpha = 0; p.y = p.originY + 20; });
                }
            } else if (phase === 'in') {
                // Materialize
                let formedCount = 0;
                particles.forEach(p => {
                    const dy = p.originY - p.y;
                    const dx = p.originX - p.x;

                    p.x += dx * 0.1;
                    p.y += dy * 0.1;
                    if (p.alpha < 1) p.alpha += 0.05;

                    if (Math.abs(dy) < 0.5 && p.alpha >= 1) formedCount++;
                });

                if (formedCount > particles.length * 0.9) {
                    phase = 'stay';
                }
            }

            // Draw Particles
            particles.forEach(p => {
                ctx.fillStyle = `rgba(255, 255, 255, ${p.alpha})`;
                ctx.fillRect(p.x, p.y, particleSize, particleSize);
            });

            animationFrameId = requestAnimationFrame(animate);
        };

        window.addEventListener('resize', resize);
        resize();
        animate();

        return () => {
            window.removeEventListener('resize', resize);
            cancelAnimationFrame(animationFrameId);
        };
    }, [texts]);

    return (
        <div ref={containerRef} className={`w-full h-[300px] flex items-center justify-center bg-black overflow-hidden ${className}`}>
            <canvas ref={canvasRef} />
        </div>
    );
};
