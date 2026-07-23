const store = require('../models/store');

/**
 * GET /api/instruments
 * Fetch all equipment inventory items
 */
const getInstruments = async (req, res) => {
  try {
    const instruments = await store.getAllInstruments();
    res.json({ success: true, data: instruments });
  } catch (error) {
    console.error('Error fetching instruments:', error);
    res.status(500).json({ success: false, message: error.message });
  }
};

/**
 * POST /api/instruments
 * Add a new equipment item to master inventory (Admin only)
 */
const addInstrument = async (req, res) => {
  try {
    const { asset_id, name, category, department, condition } = req.body;
    if (!asset_id || !name) {
      return res.status(400).json({ success: false, message: 'Asset ID and Name are required.' });
    }

    const newItem = await store.createInstrument({
      asset_id,
      name,
      category: category || 'Accessory',
      department: department || 'Production',
      condition: condition || 'Good',
      status: 'Available',
      assigned_to: null
    });

    res.status(201).json({ success: true, data: newItem });
  } catch (error) {
    console.error('Error adding instrument:', error);
    res.status(500).json({ success: false, message: error.message });
  }
};

/**
 * PUT /api/instruments/:id
 * Update equipment details or status (Admin function)
 */
const updateInstrument = async (req, res) => {
  try {
    const { id } = req.params;
    const updated = await store.updateInstrument(id, req.body);
    res.json({ success: true, data: updated });
  } catch (error) {
    console.error('Error updating instrument:', error);
    res.status(500).json({ success: false, message: error.message });
  }
};

/**
 * DELETE /api/instruments/:id
 * Delete instrument item
 */
const deleteInstrument = async (req, res) => {
  try {
    const { id } = req.params;
    await store.deleteInstrument(id);
    res.json({ success: true, message: 'Equipment deleted successfully.' });
  } catch (error) {
    console.error('Error deleting instrument:', error);
    res.status(500).json({ success: false, message: error.message });
  }
};

module.exports = {
  getInstruments,
  addInstrument,
  updateInstrument,
  deleteInstrument
};
