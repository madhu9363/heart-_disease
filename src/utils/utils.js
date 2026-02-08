/**
 * Mock Prediction Logic for Heart Disease
 * Based on common risk factors found in datasets like Cleveland Heart Disease dataset.
 */

export const predictHeartDisease = (data) => {
    let score = 0;

    // 1. Age (Older = Higher Risk)
    const age = parseInt(data.age);
    if (age > 50) score += 2;
    else if (age > 35) score += 1;

    // 2. Sex (Male = Slightly Higher Risk statistically in some datasets)
    if (data.sex === 'male') score += 1;

    // 3. Chest Pain Type (cp)
    // 0: Typical Angina, 1: Atypical Angina, 2: Non-anginal Pain, 3: Asymptomatic
    // Higher CP value often correlates with higher risk in some encodings, but let's assume specific types are riskier.
    // Let's assume 0 is low risk, 1-3 are progressively higher for this mock.
    const cp = parseInt(data.cp);
    if (cp >= 2) score += 2;
    else if (cp === 1) score += 1;

    // 4. Resting Blood Pressure (trestbps)
    const trestbps = parseInt(data.trestbps);
    if (trestbps > 140) score += 2;
    else if (trestbps > 130) score += 1;

    // 5. Cholesterol (chol)
    const chol = parseInt(data.chol);
    if (chol > 240) score += 2;
    else if (chol > 200) score += 1;

    // 6. Max Heart Rate (thalach) - Lower max heart rate achieved can be a sign
    const thalach = parseInt(data.thalach);
    if (thalach < 100) score += 2; // Low max heart rate
    else if (thalach < 140) score += 1;

    // Normalize Score to a probability
    // Max possible score approx: 2+1+2+2+2+2 = 11
    const maxScore = 11;
    const probability = Math.min(Math.round((score / maxScore) * 100), 99);

    let result = 'Low Risk';
    let advice = 'Keep up the healthy lifestyle! Maintain a balanced diet and regular exercise.';

    if (probability > 60) {
        result = 'High Risk';
        advice = 'Please consult a cardiologist immediately. Your risk factors indicate a need for professional evaluation.';
    } else if (probability > 30) {
        result = 'Moderate Risk';
        advice = 'Consider improving your diet and exercise routine. Regular check-ups are recommended.';
    }

    return {
        risk: result,
        probability: probability,
        advice: advice
    };
};
