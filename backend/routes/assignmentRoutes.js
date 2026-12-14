import { Router } from 'express';
import { createAssignment, listAssignments, listEvaluators } from '../controllers/assignmentController.js';
import { allowRoles, authenticate } from '../middleware/auth.js';
const router = Router();
router.use(authenticate);
router.get('/', listAssignments);
router.post('/', allowRoles('ADMIN'), createAssignment);
router.get('/evaluators', allowRoles('ADMIN'), listEvaluators);
export default router;
