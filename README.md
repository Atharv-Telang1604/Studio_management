# 🎬 Studio Instrument & Equipment Management System

A full-stack web application designed for video production studios to track equipment check-outs for outdoor shoots, manage equipment check-ins, monitor inventory stock in real-time, and view live assignments ("Who has what right now").

---

## 🌟 Key Features

### 👤 Shoot Crew (User Panel)
1. **Outdoor Shoot Entry Form**: Select crew member name, shoot location/purpose, expected return date/time, and search/select equipment from master inventory.
2. **Real-time Availability Filter**: Only equipment currently available in studio can be checked out.
3. **Active Outdoor Assignments & Easy Check IN**: View currently borrowed items with a 1-click **Check IN / Return** button with condition notes.

### 🛡️ Studio Manager (Admin Panel)
1. **Live "Who Has What Right Now" Board**: Instant visibility into active outdoor shoots, staff names, location details, and borrowed instruments.
2. **Master Equipment Catalog**: Add new instruments, edit item conditions (`Good`, `Needs Repair`, `Under repair`), or remove items. Pre-loaded with all **50+ items** from your Google Sheet.
3. **Audit History & CSV Export**: Export borrowing history reports directly to CSV/Excel format.

### 🎓 Interactive Backend Tutorial Tab
- Built-in interactive visual guide in the app that teaches how Express routes, SQL queries, and Supabase client calls work step-by-step!

---

## 🚀 Quick Setup & Installation Guide

### 1. Database Setup (Supabase)
1. Go to [https://app.supabase.com](https://app.supabase.com) and log in or create a free account.
2. Create a new project.
3. In your Supabase Dashboard, click on **SQL Editor** in the left menu.
4. Open the `supabase_schema.sql` file in this repository, copy all contents, paste it into the Supabase SQL Editor, and click **RUN**.
5. Go to **Project Settings -> API** in Supabase and copy your `Project URL` and `anon` key or `service_role` key.

### 2. Backend Setup
```bash
# Navigate to backend directory
cd backend

# Install dependencies
npm install

# (Optional) Update backend/.env with your Supabase credentials:
# SUPABASE_URL=https://your-project.supabase.co
# SUPABASE_SERVICE_ROLE_KEY=your-key

# Start backend server
npm start
```
*Note: If Supabase keys are not set, the backend will automatically run with the built-in pre-seeded dataset containing all 50 items from your Google Sheet so you can test immediately!*

### 3. Frontend Setup
```bash
# Open a new terminal and navigate to frontend directory
cd frontend

# Install dependencies
npm install

# Launch Vite development server
npm run dev
```
Open your browser at `http://localhost:5173`.

---

## 📖 How to Write the Backend (Step-by-Step Tutorial)

### 1. Connecting Express to Supabase (`backend/config/supabase.js`)
```javascript
const { createClient } = require('@supabase/supabase-js');

const supabaseUrl = process.env.SUPABASE_URL;
const supabaseKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

const supabase = createClient(supabaseUrl, supabaseKey);
module.exports = supabase;
```

### 2. Writing the Equipment Check-Out Endpoint (`backend/controllers/logController.js`)
When a user submits a check-out entry, the backend performs two actions:
1. Inserts a new record into `checkout_logs`.
2. Updates all checked out instruments' status to `'Checked Out'` and sets `assigned_to = user_name`.

```javascript
const checkOutInstruments = async (req, res) => {
  const { user_name, location_purpose, expected_in_time, items } = req.body;

  // Save log entry in Supabase
  const { data: log, error } = await supabase
    .from('checkout_logs')
    .insert([{
      user_name,
      location_purpose,
      out_time: new Date().toISOString(),
      expected_in_time,
      status: 'ACTIVE',
      items
    }])
    .select();

  // Update instruments status to 'Checked Out'
  const itemIds = items.map(i => i.id);
  await supabase
    .from('instruments')
    .update({ status: 'Checked Out', assigned_to: user_name })
    .in('id', itemIds);

  res.status(201).json({ success: true, data: log[0] });
};
```

### 3. Writing the Check-IN / Return Endpoint (`backend/controllers/logController.js`)
When equipment is brought back to studio:
1. Marks the log status as `'RETURNED'`.
2. Resets the instruments' status back to `'Available'` in studio inventory.

```javascript
const checkInInstruments = async (req, res) => {
  const { id } = req.params;
  const { return_notes } = req.body;

  // 1. Get log details
  const { data: log } = await supabase.from('checkout_logs').select('*').eq('id', id).single();

  // 2. Mark log as RETURNED
  await supabase
    .from('checkout_logs')
    .update({
      status: 'RETURNED',
      actual_in_time: new Date().toISOString(),
      return_notes
    })
    .eq('id', id);

  // 3. Reset instruments back to Available
  const itemIds = log.items.map(i => i.id);
  await supabase
    .from('instruments')
    .update({ status: 'Available', assigned_to: null })
    .in('id', itemIds);

  res.json({ success: true, message: 'Equipment returned to studio stock!' });
};
```

---

## 📁 Repository File Structure
```
d:/Studio_Management/
├── supabase_schema.sql         # Supabase SQL database creation & seed script
├── backend/
│   ├── config/
│   │   └── supabase.js         # Supabase client connection
│   ├── controllers/            # API Controllers (Instruments, Checkouts, Users)
│   ├── routes/                 # Express REST API routes
│   ├── data/                   # Pre-seeded Google Sheet inventory array
│   ├── models/                 # Unified data store layer
│   ├── server.js               # Express server entry point
│   ├── .env                    # Environment variables
│   └── package.json
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   ├── Navbar.jsx          # Header & Tab Switcher
│   │   │   ├── UserCheckout.jsx    # Shoot Crew Check-Out/In Form
│   │   │   ├── AdminDashboard.jsx  # Live "Who Has What" & Master Inventory
│   │   │   └── BackendTutorial.jsx # Interactive Backend Code Guide
│   │   ├── App.jsx                 # React root component & state sync
│   │   ├── index.css               # Glassmorphism dark theme styling
│   │   └── main.jsx
│   ├── index.html
│   ├── vite.config.js
│   └── package.json
└── README.md
```
