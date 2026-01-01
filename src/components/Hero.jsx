import React from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

const Hero = () => {
    const { scrollY } = useScroll();

    // Interactions
    const scale = useTransform(scrollY, [0, 600], [1, 0.6]);
    const opacity = useTransform(scrollY, [0, 400], [1, 0]);
    const y = useTransform(scrollY, [0, 600], [0, 200]);

    return (
        <section style={{ height: '150vh', position: 'relative' }}>
            <div style={{ position: 'sticky', top: 0, height: '100vh', width: '100%', overflow: 'hidden' }}>

                {/* Main Content Container */}
                <motion.div
                    style={{ scale, opacity, y, height: '100%', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', position: 'relative', zIndex: 10, pointerEvents: 'none' }}
                >
                    {/* Brand Pill */}
                    <div style={{
                        pointerEvents: 'auto',
                        background: 'rgba(255, 255, 255, 0.08)',
                        backdropFilter: 'blur(10px)',
                        padding: '8px 24px',
                        borderRadius: '20px',
                        border: '1px solid rgba(255, 255, 255, 0.1)',
                        marginBottom: '2rem',
                        fontSize: '0.8rem',
                        letterSpacing: '0.15em',
                        textTransform: 'uppercase',
                        fontWeight: 600,
                        color: '#F2D6A2'
                    }}>
                        Cosmo Pips
                    </div>

                    {/* Headline */}
                    <h1 style={{
                        fontSize: 'clamp(3.5rem, 7vw, 6rem)',
                        fontWeight: 700,
                        letterSpacing: '-0.02em',
                        textAlign: 'center',
                        lineHeight: 1,
                        marginBottom: '1.5rem',
                        background: 'linear-gradient(to bottom, #ffffff, #aaaaaa)',
                        WebkitBackgroundClip: 'text',
                        WebkitTextFillColor: 'transparent',
                        textShadow: '0 10px 30px rgba(0,0,0,0.5)'
                    }}>
                        Trade with <span style={{ color: '#F2D6A2', WebkitTextFillColor: '#F2D6A2' }}>gravity</span>.
                    </h1>

                    {/* Subheadline */}
                    <p style={{
                        fontSize: '1.1rem',
                        maxWidth: '500px',
                        margin: '0 auto 3rem',
                        color: 'rgba(255,255,255,0.7)',
                        textAlign: 'center',
                        lineHeight: 1.6
                    }}>
                        Institutional-grade challenges. Precision rules. Real capital.<br />
                        Experience the pull of superior liquidity.
                    </p>

                    {/* CTAs */}
                    <div style={{ display: 'flex', gap: '1.5rem', justifyContent: 'center', alignItems: 'center', pointerEvents: 'auto' }}>
                        <button style={{
                            background: 'linear-gradient(135deg, #d4af7a 0%, #aa8b5b 100%)',
                            color: '#0B0B15',
                            border: 'none',
                            padding: '1rem 2.5rem',
                            fontWeight: 700,
                            boxShadow: '0 4px 20px rgba(212, 175, 122, 0.3)',
                            display: 'flex',
                            alignItems: 'center',
                            gap: '0.5rem'
                        }}>
                            Enter Orbit <span>→</span>
                        </button>
                        <button style={{
                            background: 'rgba(255,255,255,0.05)',
                            color: '#fff',
                            border: '1px solid rgba(255,255,255,0.15)',
                            padding: '1rem 2.5rem',
                            backdropFilter: 'blur(5px)'
                        }}>
                            View Rules
                        </button>
                    </div>

                    {/* Floating Stats - Left */}
                    <div style={{
                        position: 'absolute',
                        left: '5%',
                        top: '50%',
                        transform: 'translateY(-50%)',
                        background: 'rgba(11, 11, 21, 0.6)',
                        backdropFilter: 'blur(12px)',
                        border: '1px solid rgba(255, 255, 255, 0.08)',
                        borderRadius: '16px',
                        padding: '1.5rem',
                        minWidth: '200px',
                        pointerEvents: 'auto',
                        display: 'none', // Hidden on mobile, shown on desktop
                        '@media (min-width: 1024px)': { display: 'block' }
                    }} className="desktop-stat">
                        <div style={{ fontSize: '0.7rem', color: 'rgba(255,255,255,0.5)', marginBottom: '0.5rem', letterSpacing: '0.1em' }}>MAX DRAWDOWN</div>
                        <div style={{ fontSize: '1.8rem', fontWeight: 700, fontFamily: 'monospace' }}>10.00%</div>
                    </div>

                    {/* Floating Stats - Right */}
                    <div style={{
                        position: 'absolute',
                        right: '5%',
                        top: '50%',
                        transform: 'translateY(-50%)',
                        background: 'rgba(11, 11, 21, 0.6)',
                        backdropFilter: 'blur(12px)',
                        border: '1px solid rgba(255, 255, 255, 0.08)',
                        borderRadius: '16px',
                        padding: '1.5rem',
                        minWidth: '200px',
                        textAlign: 'right',
                        pointerEvents: 'auto',
                        display: 'none',
                        '@media (min-width: 1024px)': { display: 'block' }
                    }} className="desktop-stat">
                        <div style={{ fontSize: '0.7rem', color: 'rgba(255,255,255,0.5)', marginBottom: '0.5rem', letterSpacing: '0.1em' }}>PROFIT TARGET</div>
                        <div style={{ fontSize: '1.8rem', fontWeight: 700, fontFamily: 'monospace' }}>8.00%</div>
                    </div>

                    {/* Scroll Indicator */}
                    <div style={{
                        position: 'absolute',
                        bottom: '3rem',
                        left: '50%',
                        transform: 'translateX(-50%)',
                        display: 'flex',
                        flexDirection: 'column',
                        alignItems: 'center',
                        gap: '0.5rem',
                        opacity: 0.7
                    }}>
                        <span style={{ fontSize: '0.7rem', letterSpacing: '0.2em' }}>SCROLL TO INITIATE</span>
                        <div style={{ width: '1px', height: '30px', background: 'linear-gradient(to bottom, #fff, transparent)' }}></div>
                    </div>

                </motion.div>
            </div>

            {/* Toggle utility for responsive stats */}
            <style>{`
            @media (min-width: 1024px) {
                .desktop-stat { display: block !important; }
            }
        `}</style>
        </section>
    );
};

export default Hero;
