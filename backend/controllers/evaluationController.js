import Assignment from '../models/Assignment.js';
import Evaluation from '../models/Evaluation.js';

export async function listEvaluations(req, res) {
  const filter = req.user.role === 'ADMIN' ? {} : { evaluator: req.user._id };
  const evaluations = await Evaluation.find(filter)
    .populate({ path: 'assignment', select: 'title learnerName description' })
    .populate('evaluator', 'name email')
    .sort({ submittedAt: -1 }).lean();
  res.json({ evaluations });
}

export async function submitEvaluation(req, res) {
  const { assignmentId, score, remarks } = req.body;
  const numericScore = Number(score);
  if (!assignmentId || !Number.isInteger(numericScore) || numericScore < 0 || numericScore > 100 || !remarks?.trim()) {
    return res.status(400).json({ message: 'Choose an assignment, provide a whole-number score from 0 to 100 and enter remarks.' });
  }
  const assignment = await Assignment.findOne({ _id: assignmentId, evaluator: req.user._id });
  if (!assignment) return res.status(404).json({ message: 'Assigned submission not found.' });

  try {
    const evaluation = await Evaluation.create({
      assignment: assignment._id, evaluator: req.user._id,
      score: numericScore, remarks: remarks.trim()
    });
    await evaluation.populate('assignment', 'title learnerName');
    await evaluation.populate('evaluator', 'name email');
    res.status(201).json({ evaluation, message: 'Evaluation submitted and finalized.' });
  } catch (error) {
    if (error.code === 11000) return res.status(409).json({ message: 'This assignment has already been evaluated.' });
    throw error;
  }
}
