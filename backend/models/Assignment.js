import mongoose from 'mongoose';

const assignmentSchema = new mongoose.Schema({
  title: { type: String, required: true, trim: true },
  learnerName: { type: String, required: true, trim: true },
  description: { type: String, trim: true, default: '' },
  evaluator: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  dueDate: { type: Date, default: null },
  status: { type: String, enum: ['PENDING', 'EVALUATED'], default: 'PENDING' }
}, { timestamps: true });

export default mongoose.model('Assignment', assignmentSchema);
