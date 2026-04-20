'use client';

import { useState } from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';

export default function DetectionForm() {
    const [file, setFile] = useState(null);
    const [loading, setLoading] = useState(false);
    const [result, setResult] = useState(null);
    const [error, setError] = useState(null);

    const handleFileChange = (e) => {
        setFile(e.target.files[0]);
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!file) return;

        setLoading(true);
        setError(null);

        const formData = new FormData();
        formData.append('file', file);

        const type = file.type.includes('video') ? 'video' : 'image';
        const endpoint = type === 'video' 
            ? 'http://localhost:5000/api/detect-video'
            : 'http://localhost:5000/api/detect-image';

        try {
            const response = await fetch(endpoint, {
                method: 'POST',
                body: formData,
            });

            const data = await response.json();

            if (response.ok) {
                setResult(data);
            } else {
                setError(data.error || 'Detection failed');
            }
        } catch (err) {
            setError(err.message);
        } finally {
            setLoading(false);
        }
    };

    const chartData = result ? [
        {
            name: 'Probability',
            Real: (result.real_probability * 100).toFixed(2),
            Fake: (result.fake_probability * 100).toFixed(2),
        }
    ] : [];

    return (
        <div className="detection-form">
            <form onSubmit={handleSubmit}>
                <input 
                    type="file" 
                    onChange={handleFileChange}
                    accept="image/*,video/*"
                    disabled={loading}
                />
                <button type="submit" disabled={loading || !file}>
                    {loading ? 'Analyzing...' : 'Detect'}
                </button>
            </form>

            {error && <div className="error">{error}</div>}

            {result && (
                <div className="results">
                    <h3>Detection Results</h3>
                    <div className="info">
                        <p>Status: {result.status}</p>
                        <p>Real Probability: {(result.real_probability * 100).toFixed(2)}%</p>
                        <p>Fake Probability: {(result.fake_probability * 100).toFixed(2)}%</p>
                        <p>Classification: {result.is_fake ? 'FAKE' : 'REAL'}</p>
                        <p>Confidence: {(result.confidence * 100).toFixed(2)}%</p>
                    </div>

                    <ResponsiveContainer width="100%" height={300}>
                        <BarChart data={chartData}>
                            <CartesianGrid strokeDasharray="3 3" />
                            <XAxis dataKey="name" />
                            <YAxis />
                            <Tooltip />
                            <Legend />
                            <Bar dataKey="Real" fill="#8884d8" />
                            <Bar dataKey="Fake" fill="#ff7300" />
                        </BarChart>
                    </ResponsiveContainer>
                </div>
            )}
        </div>
    );
}
