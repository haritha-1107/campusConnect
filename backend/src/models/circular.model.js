import mongoose from 'mongoose';

const circularSchema = new mongoose.Schema(
  {
    title: { type: String, required: true },
    description: { type: String, default: '' },
    department: { type: String, default: 'ALL' },
    attachment: { type: String }, // URL to uploaded PDF
    postedBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  },
  { timestamps: { createdAt: true, updatedAt: true } }
);

const Circular = mongoose.model('Circular', circularSchema);
export default Circular;
