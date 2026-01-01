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

const METRICS = [
    { label: 'Evaluation Target', onePhase: '10%', twoPhase: '8% / 5%' },
    { label: 'Stop Out Level', onePhase: '6%', twoPhase: '10%' },
    { label: 'Daily Pause', onePhase: '4%', twoPhase: '5%' },
    { label: 'Profit Split', onePhase: 'up to 100%', twoPhase: 'up to 100%' },
    { label: 'Time Limit', onePhase: 'Unlimited', twoPhase: 'Unlimited' },
    { label: 'Leverage', onePhase: '1:30', twoPhase: '1:30' },
    { label: 'Bonuses', onePhase: '-', twoPhase: 'From $15' },
];

const ComparisonTable = () => {
    const [selectedTierIndex, setSelectedTierIndex] = useState(0);
    const activeTier = TIERS[selectedTierIndex];

    return (
        <section style={{
            position: 'relative',
            padding: '4rem 2rem 8rem',
            background: 'var(--color-bg-deep)',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center'
        }}>

            <div style={{ width: '100%', maxWidth: '1000px', position: 'relative' }}>

                {/* Size Selector Pills */}
                <div style={{
                    display: 'flex',
                    flexWrap: 'wrap',
                    justifyContent: 'center',
                    gap: '1rem',
                    marginBottom: '3rem',
                    position: 'relative',
                    zIndex: 10
                }}>
                    {TIERS.map((tier, idx) => {
                        const isSelected = idx === selectedTierIndex;
                        return (
                            <button
                                key={tier.id}
                                onClick={() => setSelectedTierIndex(idx)}
                                style={{
                                    padding: '12px 28px',
                                    borderRadius: '100px',
                                    border: isSelected ? '1px solid #fff' : '1px solid rgba(255,255,255,0.2)',
                                    background: isSelected ? '#fff' : 'rgba(255,255,255,0.0)',
                                    color: isSelected ? '#000' : '#fff',
                                    fontSize: '1.1rem',
                                    fontWeight: 600,
                                    cursor: 'pointer',
                                    transition: 'all 0.3s',
                                    minWidth: '100px',
                                }}
                            >
                                ${tier.size / 1000}K
                            </button>
                        );
                    })}
                </div>

                {/* Table Layout */}
                <div style={{
                    position: 'relative',
                    borderRadius: '24px',
                    overflow: 'hidden',
                    border: '1px solid rgba(255,255,255,0.1)'
                }}>
                    {/* Background Planet (Confined to Table) */}
                    <AnimatePresence mode="popLayout">
                        <motion.div
                            key={activeTier.id}
                            initial={{ opacity: 0, scale: 1.1 }}
                            animate={{ opacity: 1, scale: 1 }}
                            exit={{ opacity: 0 }}
                            transition={{ duration: 0.8 }}
                            style={{
                                position: 'absolute',
                                inset: 0,
                                zIndex: 0,
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center'
                            }}
                        >
                            <img
                                src={activeTier.planetImg}
                                alt=""
                                style={{
                                    width: '80%',   // Constrain size so they don't visually overwhelm
                                    height: '80%',
                                    objectFit: 'contain', // Ensure full planet is seen consistently
                                    filter: 'brightness(0.9) contrast(1.1)', // Significantly brighter as requested
                                    opacity: 0.8
                                }}
                            />
                            {/* Gradient for readability */}
                            <div style={{
                                position: 'absolute',
                                inset: 0,
                                background: 'linear-gradient(to right, rgba(11,11,21,0.95) 0%, rgba(11,11,21,0.6) 50%, rgba(11,11,21,0.95) 100%)'
                            }}></div>
                        </motion.div>
                    </AnimatePresence>

                    <div style={{ position: 'relative', zIndex: 1, padding: '4rem' }}>

                        {/* Header Titles */}
                        <div style={{
                            display: 'grid',
                            gridTemplateColumns: '1.2fr 1fr 1fr',
                            marginBottom: '3rem',
                            textAlign: 'left'
                        }}>
                            <div></div>
                            <div style={{ fontSize: '1.2rem', fontWeight: 700, color: '#fff' }}>Step 1</div>
                            <div style={{ fontSize: '1.2rem', fontWeight: 700, color: '#D4AF37' }}>Hyper Growth Account</div>
                        </div>

                        {/* Metric Rows */}
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '2.5rem' }}>
                            {METRICS.map((metric, i) => (
                                <div key={i} style={{
                                    display: 'grid',
                                    gridTemplateColumns: '1.2fr 1fr 1fr',
                                    alignItems: 'center',
                                    borderBottom: '1px solid rgba(255,255,255,0.05)',
                                    paddingBottom: '0.5rem'
                                }}>
                                    <div style={{ fontSize: '1.1rem', fontWeight: 700, fontStyle: 'italic', color: '#fff' }}>
                                        {metric.label}
                                    </div>
                                    <div style={{ fontSize: '1.1rem', color: 'rgba(255,255,255,0.9)' }}>
                                        {metric.onePhase}
                                    </div>
                                    <div style={{ fontSize: '1.1rem', color: 'rgba(255,255,255,0.9)' }}>
                                        {metric.twoPhase}
                                    </div>
                                </div>
                            ))}

                            {/* One Time Fee Row */}
                            <div style={{
                                display: 'grid',
                                gridTemplateColumns: '1.2fr 1fr 1fr',
                                alignItems: 'center',
                                marginTop: '1rem'
                            }}>
                                <div style={{ fontSize: '1.1rem', fontWeight: 700, fontStyle: 'italic', color: '#fff' }}>
                                    One Time Fee
                                </div>
                                <div style={{ fontSize: '1.2rem', color: '#fff' }}>
                                    ${activeTier.onePhase.price}
                                </div>
                                <div style={{ fontSize: '1.2rem', color: '#fff' }}>
                                    ${activeTier.twoPhase.price}
                                </div>
                            </div>
                        </div>

                    </div>
                </div>

            </div>
        </section>
    );
};

export default ComparisonTable;
