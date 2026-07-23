const store = require('../models/store');

/**
 * GET /api/users
 * Fetch list of staff users from database
 */
const getStaffUsers = async (req, res) => {
  try {
    const staff = await store.getAllStaff();
    res.json({ success: true, data: staff });
  } catch (error) {
    console.error('Error fetching staff users:', error);
    res.status(500).json({ success: false, message: error.message });
  }
};

/**
 * POST /api/users/login
 * Authenticate user or admin with password verification
 */
const loginUser = async (req, res) => {
  try {
    const { name, email, password, role } = req.body;

    if (!password || password.trim().length === 0) {
      return res.status(400).json({ success: false, message: 'Password is required to log in.' });
    }

    if (role === 'admin') {
      if (password !== 'admin123' && password !== 'admin') {
        return res.status(401).json({
          success: false,
          message: '❌ Invalid Admin Password! Default Admin Password is: admin123'
        });
      }

      const adminUser = await store.createStaffUser({
        name: name || 'Studio Admin',
        email: email || 'admin@studio.com',
        password: password,
        role: 'admin',
        department: 'Management'
      });

      return res.json({
        success: true,
        message: 'Admin authentication successful',
        data: adminUser
      });
    }

    // Shoot Crew User Authentication
    const userName = name ? name.trim() : '';
    const userEmail = email || (userName ? `${userName.toLowerCase().replace(/\s+/g, '')}@studio.com` : '');

    const staffList = await store.getAllStaff();
    const existingUser = staffList.find(u => 
      (userName && u.name.toLowerCase() === userName.toLowerCase()) || 
      (userEmail && u.email.toLowerCase() === userEmail.toLowerCase())
    );

    if (existingUser && existingUser.password) {
      if (existingUser.password !== password) {
        return res.status(401).json({ success: false, message: '❌ Incorrect Password. Please enter the correct password.' });
      }
    }

    const userData = existingUser || await store.createStaffUser({
      name: userName || 'Crew Member',
      email: userEmail || 'crew@studio.com',
      password: password,
      role: 'user',
      department: 'Production'
    });

    res.json({
      success: true,
      message: 'Login successful',
      data: userData
    });

  } catch (error) {
    console.error('Error during login:', error);
    res.status(500).json({ success: false, message: error.message });
  }
};

/**
 * POST /api/users/signup
 * Save user profile and password to Supabase staff_users table
 */
const createStaffUser = async (req, res) => {
  try {
    const { name, email, password, role, department } = req.body;
    if (!name) {
      return res.status(400).json({ success: false, message: 'Full name is required' });
    }

    if (!password || password.trim().length === 0) {
      return res.status(400).json({ success: false, message: 'Password is required' });
    }

    const userEmail = email || `${name.toLowerCase().replace(/\s+/g, '')}@studio.com`;

    const user = await store.createStaffUser({
      name,
      email: userEmail,
      password: password,
      role: role || 'user',
      department: department || (role === 'admin' ? 'Management' : 'Production')
    });

    res.status(201).json({ success: true, data: user });
  } catch (error) {
    console.error('Error creating staff user:', error);
    res.status(500).json({ success: false, message: error.message });
  }
};

module.exports = {
  getStaffUsers,
  loginUser,
  createStaffUser
};
