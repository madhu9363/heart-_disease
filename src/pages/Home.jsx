import React from 'react';
import { Link } from 'react-router-dom';
import { Activity, HeartPulse } from 'lucide-react';

const Home = () => {
    return (
        <div className="container" style={{ paddingTop: '4rem', paddingBottom: '4rem' }}>
            <header style={{ marginBottom: '4rem', textAlign: 'center' }}>
                <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1rem' }}>
                    <HeartPulse size={48} color="var(--color-secondary)" />
                    <h1 style={{ fontSize: '3rem', fontWeight: '800', background: 'linear-gradient(to right, var(--color-secondary), var(--color-primary))', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
                        HeartGuard
                    </h1>
                </div>
                <p style={{ fontSize: '1.25rem', color: 'var(--color-text-muted)', maxWidth: '600px', margin: '0 auto' }}>
                    Advanced Heart Disease Prediction using AI. Check your health status instantly with our secure and private tool.
                </p>
            </header>

            <main className="glass-panel" style={{ padding: '3rem', textAlign: 'center', maxWidth: '800px', margin: '0 auto' }}>
                <Activity size={64} color="var(--color-accent)" style={{ marginBottom: '2rem' }} />
                <h2 style={{ fontSize: '2rem', marginBottom: '1rem' }}>Know Your Risk</h2>
                <p style={{ marginBottom: '2rem', color: 'var(--color-text-muted)' }}>
                    Our prediction model analyzes key health indicators to provide an immediate assessment.
                    Please consult with a medical professional for accurate diagnosis.
                </p>
                <Link
                    to="/predict"
                    style={{
                        display: 'inline-block',
                        padding: '1rem 2rem',
                        background: 'linear-gradient(135deg, var(--color-primary), var(--color-secondary))',
                        borderRadius: '9999px',
                        fontWeight: '600',
                        fontSize: '1.125rem',
                        boxShadow: '0 4px 14px 0 rgba(99, 102, 241, 0.39)'
                    }}
                >
                    Check Now
                </Link>
            </main>
        </div>
    );
};

export default Home;
