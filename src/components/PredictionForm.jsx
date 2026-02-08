import React, { useState } from 'react';
import { predictHeartDisease } from '../utils/utils';
import ResultModal from './ResultModal';
import { Activity, Heart, User, Thermometer, Wind, Zap } from 'lucide-react';

const PredictionForm = () => {
    const [formData, setFormData] = useState({
        age: '',
        sex: 'male',
        cp: '0',
        trestbps: '',
        chol: '',
        thalach: ''
    });

    const [result, setResult] = useState(null);
    const [isLoading, setIsLoading] = useState(false);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        setIsLoading(true);

        // Simulate network delay for better UX
        setTimeout(() => {
            const prediction = predictHeartDisease(formData);
            setResult(prediction);
            setIsLoading(false);
        }, 1500);
    };

    const closeModal = () => {
        setResult(null);
        setFormData({
            age: '',
            sex: 'male',
            cp: '0',
            trestbps: '',
            chol: '',
            thalach: ''
        });
    };

    return (
        <>
            <div className="glass-panel" style={{ padding: '2rem', maxWidth: '600px', margin: '0 auto' }}>
                <h2 style={{ textAlign: 'center', marginBottom: '2rem', fontSize: '1.75rem' }}>
                    Enter Health Details
                </h2>

                <form onSubmit={handleSubmit} style={{ display: 'grid', gap: '1.5rem' }}>

                    {/* Age & Sex Row */}
                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                        <div className="input-group">
                            <label style={{ display: 'block', marginBottom: '0.5rem', fontSize: '0.9rem', color: 'var(--color-text-muted)' }}>
                                <User size={16} style={{ display: 'inline', marginRight: '0.5rem' }} />
                                Age
                            </label>
                            <input
                                type="number"
                                name="age"
                                required
                                min="1"
                                max="120"
                                value={formData.age}
                                onChange={handleChange}
                                style={{
                                    width: '100%',
                                    padding: '0.75rem',
                                    borderRadius: '0.5rem',
                                    border: '1px solid rgba(255,255,255,0.1)',
                                    background: 'rgba(0,0,0,0.2)',
                                    color: 'white'
                                }}
                            />
                        </div>

                        <div className="input-group">
                            <label style={{ display: 'block', marginBottom: '0.5rem', fontSize: '0.9rem', color: 'var(--color-text-muted)' }}>
                                <User size={16} style={{ display: 'inline', marginRight: '0.5rem' }} />
                                Sex
                            </label>
                            <select
                                name="sex"
                                value={formData.sex}
                                onChange={handleChange}
                                style={{
                                    width: '100%',
                                    padding: '0.75rem',
                                    borderRadius: '0.5rem',
                                    border: '1px solid rgba(255,255,255,0.1)',
                                    background: 'rgba(0,0,0,0.2)',
                                    color: 'white'
                                }}
                            >
                                <option value="male">Male</option>
                                <option value="female">Female</option>
                            </select>
                        </div>
                    </div>

                    {/* Chest Pain */}
                    <div className="input-group">
                        <label style={{ display: 'block', marginBottom: '0.5rem', fontSize: '0.9rem', color: 'var(--color-text-muted)' }}>
                            <Heart size={16} style={{ display: 'inline', marginRight: '0.5rem' }} />
                            Chest Pain Type
                        </label>
                        <select
                            name="cp"
                            value={formData.cp}
                            onChange={handleChange}
                            style={{
                                width: '100%',
                                padding: '0.75rem',
                                borderRadius: '0.5rem',
                                border: '1px solid rgba(255,255,255,0.1)',
                                background: 'rgba(0,0,0,0.2)',
                                color: 'white'
                            }}
                        >
                            <option value="0">Typical Angina</option>
                            <option value="1">Atypical Angina</option>
                            <option value="2">Non-anginal Pain</option>
                            <option value="3">Asymptomatic</option>
                        </select>
                    </div>

                    {/* Blood Pressure & Cholesterol */}
                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                        <div className="input-group">
                            <label style={{ display: 'block', marginBottom: '0.5rem', fontSize: '0.9rem', color: 'var(--color-text-muted)' }}>
                                <Activity size={16} style={{ display: 'inline', marginRight: '0.5rem' }} />
                                Resting BP (mm Hg)
                            </label>
                            <input
                                type="number"
                                name="trestbps"
                                required
                                placeholder="e.g. 120"
                                value={formData.trestbps}
                                onChange={handleChange}
                                style={{
                                    width: '100%',
                                    padding: '0.75rem',
                                    borderRadius: '0.5rem',
                                    border: '1px solid rgba(255,255,255,0.1)',
                                    background: 'rgba(0,0,0,0.2)',
                                    color: 'white'
                                }}
                            />
                        </div>

                        <div className="input-group">
                            <label style={{ display: 'block', marginBottom: '0.5rem', fontSize: '0.9rem', color: 'var(--color-text-muted)' }}>
                                <Thermometer size={16} style={{ display: 'inline', marginRight: '0.5rem' }} />
                                Cholesterol (mg/dl)
                            </label>
                            <input
                                type="number"
                                name="chol"
                                required
                                placeholder="e.g. 200"
                                value={formData.chol}
                                onChange={handleChange}
                                style={{
                                    width: '100%',
                                    padding: '0.75rem',
                                    borderRadius: '0.5rem',
                                    border: '1px solid rgba(255,255,255,0.1)',
                                    background: 'rgba(0,0,0,0.2)',
                                    color: 'white'
                                }}
                            />
                        </div>
                    </div>

                    {/* Max Heart Rate */}
                    <div className="input-group">
                        <label style={{ display: 'block', marginBottom: '0.5rem', fontSize: '0.9rem', color: 'var(--color-text-muted)' }}>
                            <Zap size={16} style={{ display: 'inline', marginRight: '0.5rem' }} />
                            Max Heart Rate
                        </label>
                        <input
                            type="number"
                            name="thalach"
                            required
                            placeholder="e.g. 150"
                            value={formData.thalach}
                            onChange={handleChange}
                            style={{
                                width: '100%',
                                padding: '0.75rem',
                                borderRadius: '0.5rem',
                                border: '1px solid rgba(255,255,255,0.1)',
                                background: 'rgba(0,0,0,0.2)',
                                color: 'white'
                            }}
                        />
                    </div>

                    <button
                        type="submit"
                        disabled={isLoading}
                        style={{
                            marginTop: '1rem',
                            padding: '1rem',
                            background: 'linear-gradient(135deg, var(--color-primary), var(--color-secondary))',
                            borderRadius: '0.5rem',
                            fontWeight: '600',
                            fontSize: '1.125rem',
                            color: 'white',
                            opacity: isLoading ? 0.7 : 1,
                            transition: 'transform 0.2s',
                            cursor: isLoading ? 'wait' : 'pointer'
                        }}
                    >
                        {isLoading ? 'Analyzing...' : 'Analyze Risk'}
                    </button>
                </form>
            </div>

            {result && <ResultModal result={result} onClose={closeModal} />}
        </>
    );
};

export default PredictionForm;
