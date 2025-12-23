const express = require('express');
const router = express.Router();
const savingsController = require('../controllers/savingsController');
const auth = require('../middlewares/auth');

router.use(auth);

router.post('/', savingsController.createSavingsPlan);
router.get('/', savingsController.getUserSavingsPlans);
router.get('/:id', savingsController.getSavingsPlan);
router.put('/:id', savingsController.updateSavingsPlan);
router.delete('/:id', savingsController.deleteSavingsPlan);
router.get('/:id/progress', savingsController.getSavingsProgress);

module.exports = router;