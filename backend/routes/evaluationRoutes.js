import { Router } from 'express';
import { listEvaluations, submitEvaluation } from '../controllers/evaluationController.js';
import { allowRoles, authenticate } from '../middleware/auth.js';
const router = Router();
router.use(authenticate);
router.get('/', listEvaluations);
router.post('/', allowRoles('EVALUATOR'), submitEvaluation);
export default router;
