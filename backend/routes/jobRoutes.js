const express = require('express');
const router = express.Router();
const {
  createJob,
  getAllJobs,
  getJobById,
  updateJob,
  deleteJob,
  getMyJobs,
  getJobStats
} = require('../controllers/jobController');
const { authenticateToken } = require('../middleware/authenticateToken');
const { authorizeRoles } = require('../middleware/authorizeRoles');

router.get('/', getAllJobs);

router.get(
  '/employer/my-jobs',
  authenticateToken,
  authorizeRoles('employer'),
  getMyJobs
);

router.get(
  '/employer/stats',
  authenticateToken,
  authorizeRoles('employer'),
  getJobStats
);

router.post('/', authenticateToken, authorizeRoles('employer'), createJob);
router.put('/:id', authenticateToken, authorizeRoles('employer'), updateJob);
router.delete('/:id', authenticateToken, authorizeRoles('employer'), deleteJob);

router.get('/:id', getJobById);

module.exports = router;