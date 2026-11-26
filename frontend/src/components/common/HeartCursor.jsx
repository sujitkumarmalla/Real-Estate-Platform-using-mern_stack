import React, { useEffect, useRef, useState } from 'react';

const HEART_COLORS = ['#f43f5e', '#ec4899', '#0d9488', '#fb7185', '#e11d48'];

/**
 * Renders a small, attractive heart follower and delicate heart trail
 * whenever the user moves the pointer on fine-pointer devices.
 */
const HeartCursor = () => {
    const [enabled, setEnabled] = useState(false);
    const [visible, setVisible] = useState(false);
    const [particles, setParticles] = useState([]);

    const mainHeartRef = useRef(null);
    const targetPos = useRef({ x: -100, y: -100 });
    const currentPos = useRef({ x: -100, y: -100 });
    const lastSpawn = useRef({ time: 0, x: -100, y: -100 });
    const particleId = useRef(0);
    const rafRef = useRef(null);
    const cleanupTimers = useRef([]);

    useEffect(() => {
        if (typeof window === 'undefined' || !window.matchMedia) return;
        const mediaQuery = window.matchMedia('(pointer: fine)');
        setEnabled(mediaQuery.matches);

        const handleMediaChange = (e) => setEnabled(e.matches);
        mediaQuery.addEventListener('change', handleMediaChange);
        return () => mediaQuery.removeEventListener('change', handleMediaChange);
    }, []);

    useEffect(() => {
        if (!enabled) return;

        const animateFollower = () => {
            currentPos.current.x += (targetPos.current.x - currentPos.current.x) * 0.24;
            currentPos.current.y += (targetPos.current.y - currentPos.current.y) * 0.24;

            if (mainHeartRef.current) {
                mainHeartRef.current.style.transform = `translate3d(${currentPos.current.x + 10}px, ${currentPos.current.y + 10}px, 0)`;
            }
            rafRef.current = requestAnimationFrame(animateFollower);
        };

        rafRef.current = requestAnimationFrame(animateFollower);

        const handleMouseMove = (e) => {
            const { clientX, clientY } = e;
            targetPos.current = { x: clientX, y: clientY };
            setVisible((prev) => (prev ? prev : true));

            const now = performance.now();
            const dx = clientX - lastSpawn.current.x;
            const dy = clientY - lastSpawn.current.y;
            const distance = Math.hypot(dx, dy);

            if (now - lastSpawn.current.time > 48 && distance > 14) {
                lastSpawn.current = { time: now, x: clientX, y: clientY };
                const id = ++particleId.current;
                const size = 9 + Math.random() * 6;
                const driftX = (Math.random() - 0.5) * 26;
                const driftY = -18 - Math.random() * 18;
                const rotate = (Math.random() - 0.5) * 40;
                const color = HEART_COLORS[id % HEART_COLORS.length];

                setParticles((prev) => [
                    ...prev.slice(-18),
                    { id, x: clientX, y: clientY, size, driftX, driftY, rotate, color },
                ]);

                const timer = setTimeout(() => {
                    setParticles((prev) => prev.filter((item) => item.id !== id));
                }, 750);
                cleanupTimers.current.push(timer);
            }
        };

        const handleMouseLeave = () => setVisible(false);

        window.addEventListener('mousemove', handleMouseMove, { passive: true });
        document.addEventListener('mouseleave', handleMouseLeave);

        return () => {
            if (rafRef.current) cancelAnimationFrame(rafRef.current);
            window.removeEventListener('mousemove', handleMouseMove);
            document.removeEventListener('mouseleave', handleMouseLeave);
            cleanupTimers.current.forEach(clearTimeout);
            cleanupTimers.current = [];
        };
    }, [enabled]);

    if (!enabled) return null;

    return (
        <div
            aria-hidden="true"
            className="fixed inset-0 pointer-events-none z-[9999] overflow-hidden"
        >
            {/* Primary smooth-following small heart */}
            <div
                ref={mainHeartRef}
                className={`fixed top-0 left-0 will-change-transform transition-opacity duration-200 ${
                    visible ? 'opacity-100' : 'opacity-0'
                }`}
                style={{ transform: 'translate3d(-100px, -100px, 0)' }}
            >
                <svg
                    width="18"
                    height="18"
                    viewBox="0 0 24 24"
                    className="drop-shadow-[0_2px_8px_rgba(244,63,94,0.55)] animate-pulse"
                >
                    <defs>
                        <linearGradient id="cursorHeartGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                            <stop offset="0%" stopColor="#fb7185" />
                            <stop offset="55%" stopColor="#f43f5e" />
                            <stop offset="100%" stopColor="#e11d48" />
                        </linearGradient>
                    </defs>
                    <path
                        fill="url(#cursorHeartGrad)"
                        stroke="#ffffff"
                        strokeWidth="1.2"
                        d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"
                    />
                </svg>
            </div>

            {/* Trailing micro-hearts */}
            {particles.map((p) => (
                <svg
                    key={p.id}
                    width={p.size}
                    height={p.size}
                    viewBox="0 0 24 24"
                    className="fixed top-0 left-0 heart-trail-particle"
                    style={{
                        left: `${p.x}px`,
                        top: `${p.y}px`,
                        '--heart-dx': `${p.driftX}px`,
                        '--heart-dy': `${p.driftY}px`,
                        '--heart-rot': `${p.rotate}deg`,
                        filter: 'drop-shadow(0 1px 4px rgba(244, 63, 94, 0.35))',
                    }}
                >
                    <path
                        fill={p.color}
                        d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"
                    />
                </svg>
            ))}
        </div>
    );
};

export default HeartCursor;
