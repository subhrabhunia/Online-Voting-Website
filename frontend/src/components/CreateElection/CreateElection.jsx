import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import './createElection.css';

const CreateElection = () => {
    const navigate = useNavigate();

    const [electionName, setElectionName] = useState('');
    const [deadline, setDeadline] = useState('');
    const [candidates, setCandidates] = useState(['']);
    const [message, setMessage] = useState('');
    const [loading, setLoading] = useState(false);

    const handleCandidateChange = (index, value) => {
        const updated = [...candidates];
        updated[index] = value;
        setCandidates(updated);
    };

    const addCandidateField = () => {
        setCandidates([...candidates, '']);
    };

    const removeCandidateField = (index) => {
        const updated = [...candidates];
        updated.splice(index, 1);
        setCandidates(updated);
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (!electionName.trim() || !deadline || candidates.some(c => !c.trim())) {
            setMessage('⚠️ Please fill all fields including all candidate names.');
            return;
        }

        if (new Date(deadline) < new Date()) {
            setMessage('⚠️ Deadline cannot be in the past.');
            return;
        }

        const trimmedCandidates = candidates.map(c => c.trim().toLowerCase());
        const hasDuplicates = new Set(trimmedCandidates).size !== trimmedCandidates.length;
        if (hasDuplicates) {
            setMessage('⚠️ Candidate names must be unique.');
            return;
        }

        const token = localStorage.getItem('token');
        if (!token) {
            setMessage('⚠️ You are not logged in. Please login as admin.');
            return;
        }

        try {
            setLoading(true);
            const res = await axios.post(
                'http://localhost:5000/api/elections',
                {
                    name: electionName.trim(),
                    candidates: candidates.map(c => c.trim()),
                    deadline: new Date(deadline).toISOString()
                },
                {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            );
            setMessage('✅ Election created successfully!');
            setTimeout(() => {
                setElectionName('');
                setDeadline('');
                setCandidates(['']);
                setMessage('');
                navigate('/admin');
            }, 1500);
        } catch (err) {
            console.error('Error creating election:', err.response || err.message);
            const errMsg = err.response?.data?.message || '❌ Error creating election. Please try again.';
            setMessage(errMsg);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="create-election-container">
            <h2>Create New Election</h2>
            {message && <p className={`message ${message.startsWith('✅') ? 'success' : 'error'}`}>{message}</p>}

            <form onSubmit={handleSubmit}>
                <input
                    type="text"
                    placeholder="Election Name"
                    value={electionName}
                    onChange={(e) => setElectionName(e.target.value)}
                    required
                />
                <input
                    type="datetime-local"
                    value={deadline}
                    onChange={(e) => setDeadline(e.target.value)}
                    required
                />

                <label>Candidate List:</label>
                {candidates.map((candidate, index) => (
                    <div key={index} className="candidate-row">
                        <input
                            type="text"
                            placeholder={`Candidate ${index + 1}`}
                            value={candidate}
                            onChange={(e) => handleCandidateChange(index, e.target.value)}
                            required
                        />
                        {candidates.length > 1 && (
                            <button
                                type="button"
                                onClick={() => removeCandidateField(index)}
                                className="remove-btn"
                                title="Remove"
                            >
                                ❌
                            </button>
                        )}
                    </div>
                ))}

                <button type="button" onClick={addCandidateField} className="add-btn">
                    ➕ Add Candidate
                </button>

                <button type="submit" className="submit-btn" disabled={loading}>
                    {loading ? 'Creating...' : 'Create Election'}
                </button>
            </form>
        </div>
    );
};

export default CreateElection;
