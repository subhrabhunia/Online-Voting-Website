// controllers/voteController.js

import Election from '../Models/Election.js';

// POST /api/vote
export const castVote = async (req, res) => {
    try {
        const { electionId, candidate } = req.body;
        const userId = req.user.userId; // from auth middleware

        // 1. Find the election
        const election = await Election.findById(electionId);
        if (!election) {
            return res.status(404).json({ error: 'Election not found' });
        }

        // 2. Check if election deadline passed
        if (new Date(election.deadline) < new Date()) {
            return res.status(400).json({ error: 'Election is closed' });
        }

        // 3. Check if user has already voted
        const alreadyVoted = election.voters?.includes(userId);
        if (alreadyVoted) {
            return res.status(403).json({ error: 'You have already voted in this election' });
        }

        // 4. Find candidate
        const candidateToVote = election.candidates.find(c => c.name === candidate);
        if (!candidateToVote) {
            return res.status(404).json({ error: 'Candidate not found' });
        }

        // 5. Increment vote count
        candidateToVote.votes += 1;

        // 6. Record user vote
        if (!election.voters) election.voters = [];
        election.voters.push(userId);

        await election.save();

        res.status(200).json({ message: 'Vote submitted successfully!' });
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: 'Server error while voting' });
    }
};
