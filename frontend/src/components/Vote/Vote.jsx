import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { useParams, useNavigate } from 'react-router-dom';
import './vote.css';

const Vote = () => {
    const { electionId } = useParams();
    const navigate = useNavigate();

    const [election, setElection] = useState(null);
    const [selectedCandidate, setSelectedCandidate] = useState('');
    const [message, setMessage] = useState('');
    const [hasVoted, setHasVoted] = useState(false);
    const [loading, setLoading] = useState(true);

    // ✅ Fetch election on mount
    useEffect(() => {
        const fetchElection = async () => {
            try {
                const token = localStorage.getItem('token');
                const res = await axios.get(`http://localhost:5000/api/elections/${electionId}`, {
                    headers: {
                        Authorization: `Bearer ${token}`
                    },
                });

                setElection(res.data.election);
                setHasVoted(res.data.hasVoted || false); // default to false
            } catch (err) {
                console.error(err);
                const msg = err.response?.data?.message || '❌ Failed to fetch election details';
                setMessage(msg);
            } finally {
                setLoading(false);
            }
        };

        fetchElection();
    }, [electionId]);

    // ✅ Submit vote
    const handleVote = async (e) => {
        e.preventDefault();

        if (!selectedCandidate) {
            setMessage('⚠️ Please select a candidate.');
            return;
        }

        try {
            const token = localStorage.getItem('token');
            await axios.post(
                'http://localhost:5000/api/vote',
                { electionId, candidate: selectedCandidate },
                {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            );

            setMessage('✅ Vote submitted successfully!');
            setHasVoted(true);
            setTimeout(() => navigate('/'), 2000);
        } catch (err) {
            console.error(err);
            const msg = err.response?.data?.error || '❌ Error submitting vote. You may have already voted.';
            setMessage(msg);
        }
    };

    // ✅ Check if election is still open
    const isElectionOpen = () => {
        if (!election) return false;
        return new Date(election.deadline) > new Date();
    };

    // ✅ UI rendering
    if (loading) {
        return <div className="vote-container">🔄 Loading election...</div>;
    }

    if (!election) {
        return <div className="vote-container error">❌ Election not found.</div>;
    }

    return (
        <div className="vote-container">
            <h2>{election.name}</h2>
            <p><strong>Deadline:</strong> {new Date(election.deadline).toLocaleString()}</p>

            {message && <p className={`message ${message.startsWith('✅') ? 'success' : 'error'}`}>{message}</p>}

            {hasVoted ? (
                <p className="info">🟡 You have already voted in this election.</p>
            ) : !isElectionOpen() ? (
                <p className="info">🔴 This election is closed.</p>
            ) : (
                <form onSubmit={handleVote}>
                    {election.candidates.map((candidate) => (
                        <label key={candidate._id} className="candidate-option">
                            <input
                                type="radio"
                                name="candidate"
                                value={candidate.name}
                                checked={selectedCandidate === candidate.name}
                                onChange={(e) => setSelectedCandidate(e.target.value)}
                            />
                            {candidate.name}
                        </label>
                    ))}

                    <button type="submit" className="vote-btn">🗳️ Submit Vote</button>
                </form>
            )}
        </div>
    );
};

export default Vote;
