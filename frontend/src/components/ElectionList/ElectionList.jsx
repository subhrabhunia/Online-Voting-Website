import React, { useEffect, useState } from 'react';
import axios from 'axios';
import './electionList.css';

const ElectionList = () => {
    const [elections, setElections] = useState([]);
    const [error, setError] = useState('');

    useEffect(() => {
        const fetchElections = async () => {
            try {
                const token = localStorage.getItem('token');
                if (!token) {
                    setError('You must be logged in to view elections.');
                    return;
                }

                const res = await axios.get('http://localhost:5000/api/elections', {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                });

                setElections(res.data);
            } catch (err) {
                console.error('Error fetching elections:', err.response?.data || err.message);
                if (err.response?.status === 403) {
                    setError('Access denied. Admin only.');
                } else {
                    setError('Failed to load elections.');
                }
            }
        };

        fetchElections();
    }, []);



    const isElectionOpen = (deadline) => {
        return new Date(deadline) > new Date();
    };

    return (
        <div className="election-list-container">
            <h2>All Elections</h2>
            {error && <p className="error-msg">{error}</p>}

            {!Array.isArray(elections) || elections.length === 0 ? (
                <p>No elections found.</p>
            ) : (
                elections.map((election) => (
                    <div key={election._id} className="election-card">
                        <h3>{election.name}</h3>
                        <p><strong>Deadline:</strong> {new Date(election.deadline).toLocaleString()}</p>
                        <p><strong>Status:</strong> {isElectionOpen(election.deadline) ? '🟢 Open' : '🔴 Closed'}</p>
                        <p><strong>Candidates:</strong></p>
                        <ul>
                            {election.candidates.map((candidate) => (
                                <li key={candidate._id}>
                                    {candidate.name} — {candidate.votes} votes
                                </li>
                            ))}
                        </ul>
                    </div>
                ))
            )}
        </div>
    );
};

export default ElectionList;
