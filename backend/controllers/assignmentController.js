import Assignment from '../models/Assignment.js';
import User from '../models/User.js';
import Evaluation from '../models/Evaluation.js';

export async function listAssignments(req, res) {
  const filter = req.user.role === 'ADMIN' ? {} : { evaluator: req.user._id };
  const assignments = await Assignment.find(filter)
    .populate('evaluator', 'name email').sort({ createdAt: -1 }).lean();
  const evaluatedIds = await Evaluation.distinct('assignment');
  const evaluated = new Set(evaluatedIds.map(String));
  res.json({ assignments: assignments.map((item) => ({
    ...item, status: evaluated.has(String(item._id)) ? 'EVALUATED' : 'PENDING'
  })) });
}

export async function createAssignment(req, res) {
  const { title, learnerName, description, evaluatorId, dueDate } = req.body;
  if (!title?.trim() || !learnerName?.trim() || !evaluatorId) {
    return res.status(400).json({ message: 'Title, learner name and evaluator are required.' });
  }
  const evaluator = await User.findOne({ _id: evaluatorId, role: 'EVALUATOR' });
  if (!evaluator) return res.status(400).json({ message: 'Select a valid evaluator account.' });
  const assignment = await Assignment.create({
    title: title.trim(), learnerName: learnerName.trim(),
    description: description || '', evaluator: evaluator._id,
    dueDate: dueDate || null
  });
  await assignment.populate('evaluator', 'name email');
  res.status(201).json({ assignment });
}

export async function listEvaluators(req, res) {
  const evaluators = await User.find({ role: 'EVALUATOR' }).select('name email').sort({ name: 1 }).lean();
  res.json({ evaluators });
}
