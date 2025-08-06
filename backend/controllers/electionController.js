import Election from '../Models/Election.js';

export const createElection = async (req, res) => {
    try {
        const { name, candidates, deadline } = req.body;

        if (!name || !deadline || !candidates || candidates.length < 2) {
            return res.status(400).json({ error: 'Please provide name, deadline, and at least 2 candidates.' });
        }

        const formattedCandidates = candidates.map(c => ({ name: c }));

        const newElection = new Election({
            name,
            deadline,
            candidates: formattedCandidates,
            createdBy: req.user.adminId
        });

        await newElection.save();

        res.status(201).json({ message: 'Election created successfully!', election: newElection });
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: 'Server error. Could not create election.' });
    }
};

export const getAllElections = async (req, res) => {
    try {
        const elections = await Election.find();
        res.status(200).json(elections);
    } catch (err) {
        res.status(500).json({ message: 'Failed to fetch elections', error: err.message });
    }
};

export const getElectionResults = async (req, res) => {
    try {
        const election = await Election.findById(req.params.id);
        if (!election) {
            return res.status(404).json({ message: 'Election not found' });
        }

        const results = election.candidates.map((c) => ({
            candidate: c.name,
            votes: c.votes,
        }));

        res.json({
            name: election.name,
            deadline: election.deadline,
            votes: results,
        });
    } catch (err) {
        res.status(500).json({ message: 'Server error' });
    }
};


export const getElectionById = async (req, res) => {
    try {
        const { id } = req.params;
        const election = await Election.findById(id);

        if (!election) {
            return res.status(404).json({ message: 'Election not found' });
        }

        // ✅ No way to check hasVoted with current schema
        const hasVoted = false;

        res.status(200).json({ election, hasVoted });
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: 'Server error' });
    }
};




