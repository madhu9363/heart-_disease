import React from 'react';
import { X, CheckCircle, AlertTriangle, AlertOctagon } from 'lucide-react';

const ResultModal = ({ result, onClose }) => {
    if (!result) return null;

    let Icon = CheckCircle;
    let color = 'var(--color-success)';

    if (result.risk === 'Moderate Risk') {
        Icon = AlertTriangle;
        color = 'var(--color-accent)'; // or yellow/orange
    } else if (result.risk === 'High Risk') {
        Icon = AlertOctagon;
        color = 'var(--color-danger)';
    }

    return (
        <div style={{
            position: 'fixed',
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            backgroundColor: 'rgba(0,0,0,0.6)',
            backdropFilter: 'blur(5px)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            zIndex: 1000
        }}>
            <div className="glass-panel" style={{
                padding: '2rem',
                maxWidth: '500px',
                width: '90%',
                position: 'relative',
                textAlign: 'center',
                animation: 'fadeIn 0.3s ease-out'
            }}>
                <button
                    onClick={onClose}
                    style={{
                        position: 'absolute',
                        top: '1rem',
                        right: '1rem',
                        background: 'transparent',
                        color: 'var(--color-text-muted)'
                    }}
                >
                    <X size={24} />
                </button>

                <Icon size={64} color={color} style={{ marginBottom: '1.5rem' }} />

                <h2 style={{ fontSize: '2rem', marginBottom: '0.5rem', color: color }}>
                    {result.risk}
                </h2>

                <div style={{
                    fontSize: '3rem',
                    fontWeight: 'bold',
                    margin: '1rem 0',
                    background: `linear-gradient(to right, ${color}, var(--color-primary))`,
                    WebkitBackgroundClip: 'text',
                    WebkitTextFillColor: 'transparent'
                }}>
                    {result.probability}%
                </div>
                <p style={{ color: 'var(--color-text-muted)', marginBottom: '1rem' }}>Probability Score</p>

                <div style={{
                    background: 'rgba(255,255,255,0.05)',
                    padding: '1rem',
                    borderRadius: '0.5rem',
                    borderLeft: `4px solid ${color}`
                }}>
                    <p style={{ lineHeight: '1.5' }}>{result.advice}</p>
                </div>

                <button
                    onClick={onClose}
                    style={{
                        marginTop: '2rem',
                        padding: '0.75rem 2rem',
                        background: color,
                        color: 'white',
                        borderRadius: '9999px',
                        fontWeight: '600',
                        fontSize: '1rem',
                        boxShadow: `0 4px 14px 0 ${(color === 'var(--color-success)' ? 'rgba(16, 185, 129, 0.4)' : color === 'var(--color-danger)' ? 'rgba(239, 68, 68, 0.4)' : 'rgba(34, 211, 238, 0.4)')}`
                    }}
                >
                    Close
                </button>
            </div>
        </div>
    );
};

export default ResultModal;
