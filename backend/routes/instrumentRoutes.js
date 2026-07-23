const express = require('express');
const router = express.Router();
const {
  getInstruments,
  addInstrument,
  updateInstrument,
  deleteInstrument
} = require('../controllers/instrumentController');

router.get('/', getInstruments);
router.post('/', addInstrument);
router.put('/:id', updateInstrument);
router.delete('/:id', deleteInstrument);

module.exports = router;
