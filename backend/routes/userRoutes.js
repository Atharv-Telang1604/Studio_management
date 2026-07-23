const express = require('express');
const router = express.Router();
const { getStaffUsers, loginUser, createStaffUser } = require('../controllers/userController');

router.get('/', getStaffUsers);
router.post('/login', loginUser);
router.post('/signup', createStaffUser);

module.exports = router;
