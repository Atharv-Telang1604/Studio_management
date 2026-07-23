const store = require('../models/store');

/**
 * POST /api/logs/checkout
 * User/Staff checks out equipment for outdoor shoot
 */
const checkOutInstruments = async (req, res) => {
  try {
    const { user_name, user_email, location_purpose, expected_in_time, items } = req.body;

    if (!user_name || !location_purpose || !items || !Array.isArray(items) || items.length === 0) {
      return res.status(400).json({
        success: false,
        message: 'Name, location/purpose, and at least 1 instrument must be selected.'
      });
    }

    const logEntry = await store.createCheckoutLog({
      user_name,
      user_email: user_email || '',
      location_purpose,
      out_time: new Date().toISOString(),
      expected_in_time: expected_in_time || new Date(Date.now() + 8 * 3600000).toISOString(),
      status: 'ACTIVE',
      items,
      return_notes: ''
    });

    res.status(201).json({
      success: true,
      message: 'Instruments checked out successfully!',
      data: logEntry
    });
  } catch (error) {
    console.error('Error during check-out:', error);
    res.status(500).json({ success: false, message: error.message });
  }
};

/**
 * POST /api/logs/checkin/:id
 * User/Staff or Admin checks in equipment when returned from shoot
 */
const checkInInstruments = async (req, res) => {
  try {
    const { id } = req.params;
    const { return_notes } = req.body;

    const updatedLog = await store.processCheckIn(id, return_notes || 'Returned in good condition');

    res.json({
      success: true,
      message: 'Instruments checked IN successfully!',
      data: updatedLog
    });
  } catch (error) {
    console.error('Error during check-in:', error);
    res.status(500).json({ success: false, message: error.message });
  }
};

/**
 * GET /api/logs
 * Retrieve all checkout & checkin activity logs
 */
const getAllLogs = async (req, res) => {
  try {
    const logs = await store.getAllLogs();
    res.json({ success: true, data: logs });
  } catch (error) {
    console.error('Error fetching logs:', error);
    res.status(500).json({ success: false, message: error.message });
  }
};

/**
 * GET /api/admin/stats
 * Get overview stats for Admin Dashboard
 */
const getAdminStats = async (req, res) => {
  try {
    const instruments = await store.getAllInstruments();
    const logs = await store.getAllLogs();

    const totalInstruments = instruments.length;
    const available = instruments.filter(i => i.status === 'Available').length;
    const checkedOut = instruments.filter(i => i.status === 'Checked Out').length;
    const underRepair = instruments.filter(i => i.status === 'Under repair').length;
    const activeAssignments = logs.filter(l => l.status === 'ACTIVE');

    res.json({
      success: true,
      data: {
        totalInstruments,
        available,
        checkedOut,
        underRepair,
        activeAssignmentsCount: activeAssignments.length,
        activeAssignments
      }
    });
  } catch (error) {
    console.error('Error fetching admin stats:', error);
    res.status(500).json({ success: false, message: error.message });
  }
};

module.exports = {
  checkOutInstruments,
  checkInInstruments,
  getAllLogs,
  getAdminStats
};
