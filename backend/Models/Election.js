import mongoose from 'mongoose';

const electionSchema = new mongoose.Schema({
    name: { type: String, required: true },
    candidates: [
        {
            name: { type: String, required: true },
            votes: { type: Number, default: 0 }
        }
    ],
    deadline: { type: Date, required: true },
    createdBy: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Admin',
        required: true
    },
    voters: [  // ✅ Add this array to track which users have voted
        {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'User'  // or 'Voter' if that's your user model
        }
    ]
}, { timestamps: true });

export default mongoose.model('Election', electionSchema);
