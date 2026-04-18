import mongoose from 'mongoose';

const registrationSchema = new mongoose.Schema(
  {
    event: { type: mongoose.Schema.Types.ObjectId, ref: 'Event', required: true },
    user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    status: { type: String, enum: ['registered', 'attended', 'cancelled'], default: 'registered' },
    details: {
      phone: { type: String },
      year: { type: String },
      rollNumber: { type: String },
      notes: { type: String },
      extra: { type: Object },
    },
  },
  { timestamps: true }
);

registrationSchema.index({ event: 1, user: 1 }, { unique: true });

const Registration = mongoose.model('Registration', registrationSchema);
export default Registration;
