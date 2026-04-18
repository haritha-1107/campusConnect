import mongoose from 'mongoose';

const eventSchema = new mongoose.Schema(
  {
    title: { type: String, required: true },
    description: { type: String, default: '' },
    date: { type: Date, required: true },
    createdBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    participants: [{ type: mongoose.Schema.Types.ObjectId, ref: 'User' }],
    posterUrl: { type: String },
    venue: { type: String, default: '' },
    club: { type: mongoose.Schema.Types.ObjectId, ref: 'Club' },
    maxParticipants: { type: Number },
  },
  { timestamps: true }
);

const Event = mongoose.model('Event', eventSchema);
export default Event;
