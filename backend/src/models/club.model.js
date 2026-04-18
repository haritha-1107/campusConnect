import mongoose from 'mongoose';

const clubSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, unique: true },
    description: { type: String, default: '' },
    facultyIncharge: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    logo: { type: String },
  },
  { timestamps: true }
);

const Club = mongoose.model('Club', clubSchema);
export default Club;
