import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { Link } from 'react-router-dom';
import './home.css';

const Home = () => {
    const [elections, setElections] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    useEffect(() => {
        const fetchElections = async () => {
            try {
                const token = localStorage.getItem('token');
                if (!token) {
                    setError('🔒 Authentication token not found. Please login.');
                    setLoading(false);
                    return;
                }

                const res = await axios.get('http://localhost:5000/api/elections', {
                    headers: { Authorization: `Bearer ${token}` },
                });

                setElections(res.data);
            } catch (err) {
                setError('❌ Error fetching elections. Please try again later.');
            } finally {
                setLoading(false);
            }
        };

        fetchElections();
    }, []);

    const isElectionOpen = (deadline) => new Date(deadline) > new Date();

    return (
        <div className="home-container">
            <h2>🗳️ Available Elections</h2>

            {loading ? (
                <p>Loading elections...</p>
            ) : error ? (
                <p className="error">{error}</p>
            ) : elections.length === 0 ? (
                <p>No elections found.</p>
            ) : (
                elections.map((election) => (
                    <div key={election._id} className="election-card">
                        <h3>{election.name}</h3>
                        <p><strong>Deadline:</strong> {new Date(election.deadline).toLocaleString()}</p>
                        <p>
                            <strong>Status:</strong>{' '}
                            {isElectionOpen(election.deadline) ? '🟢 Open' : '🔴 Closed'}
                        </p>

                        {isElectionOpen(election.deadline) ? (
                            <Link to={`/vote/${election._id}`} className="vote-link">
                                🗳️ Vote Now
                            </Link>
                        ) : (
                            <Link to={`/results/${election._id}`} className="vote-link">
                                📊 View Results
                            </Link>
                        )}
                    </div>
                ))
            )}
        </div>
    );
};

export default Home;
