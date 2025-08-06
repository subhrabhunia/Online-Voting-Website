import express from 'express';
import {
    createElection,
    getAllElections,
    getElectionResults,
    getElectionById    // ✅ Fix: Import the missing function
} from '../controllers/electionController.js';

import { verifyAdmin } from '../middleware/verifyAdmin.js';
import { verifyToken } from '../middleware/auth.js';

const router = express.Router();

// ✅ Admin route to create an election
router.post('/', verifyToken, verifyAdmin, createElection);

// ✅ Voter route to get all elections
router.get('/', verifyToken, getAllElections);

// ✅ Voter route to get election results
router.get('/results/:id', verifyToken, getElectionResults);

// ✅ Voter route to get a specific election (used in vote page)
router.get('/:id', verifyToken, getElectionById);

export default router;
