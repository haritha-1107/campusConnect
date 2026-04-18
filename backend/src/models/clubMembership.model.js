import mongoose from 'mongoose';

const clubMembershipSchema = new mongoose.Schema(
  {
    club: { type: mongoose.Schema.Types.ObjectId, ref: 'Club', required: true },
    student: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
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

clubMembershipSchema.index({ club: 1, student: 1 }, { unique: true });

const ClubMembership = mongoose.model('ClubMembership', clubMembershipSchema);
export default ClubMembership;
