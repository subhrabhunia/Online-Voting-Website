// routes/voteRoutes.js

import express from 'express';
import { castVote } from '../controllers/voteController.js';
import { verifyToken } from '../middleware/auth.js';

const router = express.Router();

router.post('/', verifyToken, castVote);

export default router;
