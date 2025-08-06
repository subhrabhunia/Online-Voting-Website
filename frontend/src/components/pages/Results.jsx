import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { useParams } from 'react-router-dom';
import './results.css';

const Results = () => {
    const { electionId } = useParams();
    const [results, setResults] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    useEffect(() => {
        const fetchResults = async () => {
            const token = localStorage.getItem('token');

            if (!token) {
                setError('🔒 You must be logged in to view election results.');
                setLoading(false);
                return;
            }

            try {
                const res = await axios.get(`http://localhost:5000/api/elections/results/${electionId}`, {
                    headers: { Authorization: `Bearer ${token}` },
                });

                setResults(res.data);
            } catch (err) {
                console.error('❌ Error fetching results:', err);
                if (err.response && err.response.status === 404) {
                    setError('Election not found. Please check the link or election ID.');
                } else {
                    setError('Something went wrong while fetching the results. Try again later.');
                }
            } finally {
                setLoading(false);
            }
        };

        fetchResults();
    }, [electionId]);

    if (loading) {
        return (
            <div className="results-container">
                <p>⏳ Loading results...</p>
            </div>
        );
    }

    if (error) {
        return (
            <div className="results-container">
                <p className="error">{error}</p>
            </div>
        );
    }

    if (!results || !results.votes || results.votes.length === 0) {
        return (
            <div className="results-container">
                <h2>No Results Yet</h2>
                <p>This election may still be ongoing or no votes have been cast.</p>
            </div>
        );
    }

    return (
        <div className="results-container">
            <h2>📊 Results for: <span>{results.name}</span></h2>
            <p><strong>🗓 Deadline:</strong> {new Date(results.deadline).toLocaleString()}</p>

            <div className="result-list">
                {results.votes.map((item, index) => (
                    <div key={index} className="result-item">
                        <span>{item.candidate}</span>
                        <strong>{item.votes} vote{item.votes !== 1 ? 's' : ''}</strong>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default Results;
