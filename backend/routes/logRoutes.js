const express = require('express');
const router = express.Router();
const {
  checkOutInstruments,
  checkInInstruments,
  getAllLogs,
  getAdminStats
} = require('../controllers/logController');

router.get('/', getAllLogs);
router.post('/checkout', checkOutInstruments);
router.post('/checkin/:id', checkInInstruments);
router.get('/admin/stats', getAdminStats);

module.exports = router;
