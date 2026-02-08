import React from 'react';
import PredictionForm from '../components/PredictionForm';
import { ArrowLeft } from 'lucide-react';
import { Link } from 'react-router-dom';

const Predict = () => {
    return (
        <div className="container" style={{ paddingTop: '2rem', paddingBottom: '4rem' }}>
            <Link to="/" style={{ display: 'inline-flex', alignItems: 'center', marginBottom: '2rem', color: 'var(--color-primary-hover)' }}>
                <ArrowLeft size={20} style={{ marginRight: '0.5rem' }} />
                Back to Home
            </Link>

            <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
                <h1 style={{ fontSize: '2.5rem', fontWeight: '800', marginBottom: '0.5rem' }}>Heart Disease Prediction</h1>
                <p style={{ color: 'var(--color-text-muted)' }}>Fill in the details below to get an AI-powered risk assessment.</p>
            </div>

            <PredictionForm />
        </div>
    );
};

export default Predict;
