import mongoose from 'mongoose';

const evaluationSchema = new mongoose.Schema({
  assignment: { type: mongoose.Schema.Types.ObjectId, ref: 'Assignment', required: true, unique: true, immutable: true },
  evaluator: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true, immutable: true },
  score: { type: Number, required: true, min: 0, max: 100, immutable: true },
  remarks: { type: String, required: true, trim: true, immutable: true },
  submittedAt: { type: Date, default: Date.now, immutable: true }
}, { timestamps: false, strict: 'throw' });

const rejectChanges = function () {
  throw new Error('Submitted evaluations are final and cannot be modified or deleted.');
};
['findOneAndUpdate', 'updateOne', 'updateMany', 'replaceOne', 'findOneAndReplace',
 'deleteOne', 'deleteMany', 'findOneAndDelete'].forEach((operation) => {
  evaluationSchema.pre(operation, rejectChanges);
});

export default mongoose.model('Evaluation', evaluationSchema);
