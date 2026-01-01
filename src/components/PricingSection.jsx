import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

// --- Configuration ---

const TIERS = [
    {
        id: 'traveler',
        tag: 'Traveler',
        size: 5000,
        planetImg: '/planets/planet-tier-1.png',
        onePhase: { price: 49 },
        twoPhase: { price: 29 },
    },
    {
        id: 'voyager',
        tag: 'Voyager',
        size: 10000,
        planetImg: '/planets/planet-tier-2.png',
        onePhase: { price: 99 },
        twoPhase: { price: 59 },
    },
    {
        id: 'navigator',
        tag: 'Navigator',
        size: 25000,
        planetImg: '/planets/planet-tier-3.png',
        onePhase: { price: 249 },
        twoPhase: { price: 149 },
    },
    {
        id: 'pioneer',
        tag: 'Pioneer',
        size: 50000,
        planetImg: '/planets/planet-tier-4.png',
        onePhase: { price: 499 },
        twoPhase: { price: 299 },
    },
    {
        id: 'pathfinder',
        tag: 'Pathfinder',
        size: 100000,
        planetImg: '/planets/planet-tier-5.png',
        onePhase: { price: 979 },
        twoPhase: { price: 549 },
    },
];

const RULES = {
    onePhase: [
        { label: 'Profit Target', value: '10%' },
        { label: 'Max Drawdown', value: '6%' },
        { label: 'Daily Drawdown', value: '4%' },
        { label: 'Min Trading Days', value: '5 Days' },
        { label: 'News Trading', value: 'Allowed' },
    ],
    twoPhase: [
        { label: 'Profit Target', value: '8% / 5%' },
        { label: 'Max Drawdown', value: '10%' },
        { label: 'Daily Drawdown', value: '5%' },
        { label: 'Min Trading Days', value: '5 Days' },
        { label: 'News Trading', value: 'Allowed' },
    ]
};

// --- Components ---

const PricingCard = ({ tier, isTwoPhase }) => {
    const price = isTwoPhase ? tier.twoPhase.price : tier.onePhase.price;

    return (
        <motion.div
            className="pricing-card"
            whileHover={{ y: -8, transition: { duration: 0.4, ease: "easeOut" } }}
            style={{
                position: 'relative',
                background: 'rgba(11, 11, 21, 0.6)',
                backdropFilter: 'blur(10px)',
                border: '1px solid rgba(255, 255, 255, 0.08)',
                borderRadius: '24px',
                width: '100%',
                height: '420px',
                overflow: 'hidden',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                padding: '2rem',
                cursor: 'default',
                boxShadow: '0 4px 30px rgba(0, 0, 0, 0.3)'
            }}
        >
            {/* Background Planet Layer */}
            <div style={{
                position: 'absolute',
                top: 0,
                left: 0,
                width: '100%',
                height: '100%',
                zIndex: 0,
                pointerEvents: 'none',
                overflow: 'hidden'
            }}>
                <motion.img
                    src={tier.planetImg}
                    alt=""
                    style={{
                        position: 'absolute',
                        bottom: '-20%',
                        right: '-20%',
                        width: '140%',
                        height: 'auto',
                        opacity: 0.6,
                        filter: 'brightness(0.8) contrast(1.1)',
                        objectFit: 'contain'
                    }}
                    transition={{ duration: 0.8 }}
                />
                {/* Gradient Overlay */}
                <div style={{
                    position: 'absolute',
                    inset: 0,
                    background: 'linear-gradient(to bottom, rgba(11,11,21,0.8) 0%, rgba(11,11,21,0.4) 50%, rgba(11,11,21,0.7) 100%)',
                    zIndex: 1
                }}></div>
            </div>

            {/* Content */}
            <div style={{ position: 'relative', zIndex: 2 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '1rem' }}>
                    <span style={{
                        background: 'rgba(255, 255, 255, 0.08)',
                        border: '1px solid rgba(255, 255, 255, 0.1)',
                        padding: '6px 14px',
                        borderRadius: '100px',
                        fontSize: '0.75rem',
                        fontWeight: 600,
                        letterSpacing: '0.05em',
                        color: 'var(--color-text-secondary)',
                        textTransform: 'uppercase'
                    }}>
                        {tier.tag}
                    </span>
                </div>

                <h3 style={{
                    fontSize: '2.5rem',
                    fontWeight: 700,
                    color: 'var(--color-text-primary)',
                    margin: 0,
                    letterSpacing: '-0.02em',
                    lineHeight: 1
                }}>
                    ${tier.size.toLocaleString()}
                </h3>
            </div>

            {/* Footer / Price / CTA */}
            <div style={{ position: 'relative', zIndex: 2 }}>
                <div style={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', marginBottom: '1.5rem' }}>
                    <div>
                        <div style={{ fontSize: '0.9rem', color: 'var(--color-text-secondary)', marginBottom: '0.2rem' }}>Refundable Fee</div>
                        <div style={{ fontSize: '2rem', fontWeight: 600, color: '#F2D6A2' }}>
                            ${price}
                        </div>
                    </div>
                </div>

                <button style={{
                    width: '100%',
                    padding: '1rem',
                    borderRadius: '12px',
                    border: '1px solid rgba(255,255,255,0.1)',
                    background: 'rgba(255,255,255,0.05)',
                    color: '#fff',
                    fontWeight: 600,
                    fontSize: '1rem',
                    cursor: 'pointer',
                    transition: 'all 0.2s',
                    backdropFilter: 'blur(5px)'
                }}
                    onMouseEnter={(e) => {
                        e.currentTarget.style.background = 'rgba(255,255,255,0.9)';
                        e.currentTarget.style.color = '#000';
                    }}
                    onMouseLeave={(e) => {
                        e.currentTarget.style.background = 'rgba(255,255,255,0.05)';
                        e.currentTarget.style.color = '#fff';
                    }}
                >
                    Select Mission
                </button>
            </div>
        </motion.div>
    );
};

const ToggleSwitch = ({ isTwoPhase, onToggle }) => {
    return (
        <div style={{
            display: 'flex',
            background: 'rgba(255,255,255,0.05)',
            padding: '4px',
            borderRadius: '100px',
            border: '1px solid rgba(255,255,255,0.1)',
            marginBottom: '3rem',
            position: 'relative'
        }}>
            <button
                onClick={() => onToggle(false)}
                style={{
                    padding: '10px 24px',
                    borderRadius: '100px',
                    background: 'transparent',
                    border: 'none',
                    color: !isTwoPhase ? '#0B0B15' : 'rgba(255,255,255,0.6)',
                    fontWeight: 600,
                    fontSize: '0.95rem',
                    position: 'relative',
                    zIndex: 2,
                    cursor: 'pointer',
                    transition: 'color 0.3s'
                }}
            >
                1-Phase Challenge
            </button>
            <button
                onClick={() => onToggle(true)}
                style={{
                    padding: '10px 24px',
                    borderRadius: '100px',
                    background: 'transparent',
                    border: 'none',
                    color: isTwoPhase ? '#0B0B15' : 'rgba(255,255,255,0.6)',
                    fontWeight: 600,
                    fontSize: '0.95rem',
                    position: 'relative',
                    zIndex: 2,
                    cursor: 'pointer',
                    transition: 'color 0.3s'
                }}
            >
                2-Phase Challenge
            </button>

            <motion.div
                layout
                transition={{ type: "spring", stiffness: 500, damping: 30 }}
                style={{
                    position: 'absolute',
                    top: 4,
                    bottom: 4,
                    left: 4,
                    width: 'calc(50% - 4px)',
                    background: '#FFFFFF',
                    borderRadius: '100px',
                    zIndex: 1,
                    x: isTwoPhase ? '100%' : '0%'
                }}
            />
        </div>
    );
};

const PricingSection = () => {
    const [isTwoPhase, setIsTwoPhase] = useState(true);

    return (
        <section style={{
            minHeight: '100vh',
            // Gradient fade in
            background: 'linear-gradient(to bottom, rgba(11, 11, 21, 0) 0%, rgba(11, 11, 21, 1) 30%)',
            padding: '8rem 2rem',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            position: 'relative',
            overflow: 'hidden',
            marginTop: '-25vh',
            paddingTop: '35vh'
        }}>
            <div style={{ textAlign: 'center', maxWidth: '700px', marginBottom: '3rem', zIndex: 10 }}>
                <h2 style={{
                    fontSize: 'clamp(3rem, 5vw, 4.5rem)',
                    fontWeight: 700,
                    marginBottom: '1rem',
                    letterSpacing: '-0.03em',
                    background: 'linear-gradient(to bottom, #fff, #999)',
                    WebkitBackgroundClip: 'text',
                    WebkitTextFillColor: 'transparent',
                }}>
                    Choose Your Orbit.
                </h2>
                <p style={{ fontSize: '1.2rem', color: 'var(--color-text-secondary)', lineHeight: 1.6 }}>
                    Select a capital tier and challenge type.
                    Identify your trajectory. Prove your skill.
                </p>
            </div>

            <ToggleSwitch isTwoPhase={isTwoPhase} onToggle={setIsTwoPhase} />

            <div style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
                gap: '1.5rem',
                width: '100%',
                maxWidth: '1400px',
                marginBottom: '4rem',
                zIndex: 10
            }}>
                <AnimatePresence mode="wait">
                    {TIERS.map((tier) => (
                        <PricingCard key={tier.id} tier={tier} isTwoPhase={isTwoPhase} />
                    ))}
                </AnimatePresence>
            </div>

        </section>
    );
};

export default PricingSection;
