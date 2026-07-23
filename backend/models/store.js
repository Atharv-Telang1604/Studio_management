const { supabase, isSupabaseConfigured } = require('../config/supabase');
const { INITIAL_INSTRUMENTS, INITIAL_STAFF } = require('../data/seedData');

// In-Memory Data Store & Pre-Seeded Inventory
let localInstruments = [...INITIAL_INSTRUMENTS];
let localStaff = [...INITIAL_STAFF];
let localLogs = [];

// Auto-seed Supabase database if tables are empty
async function autoSeedSupabaseIfEmpty() {
  if (!isSupabaseConfigured || !supabase) return;

  try {
    const { data: existingInst, error: instErr } = await supabase.from('instruments').select('id').limit(1);
    if (!instErr && (!existingInst || existingInst.length === 0)) {
      console.log('🌱 Seeding 50 instruments into Supabase Cloud Database...');
      const seedItems = INITIAL_INSTRUMENTS.map(({ id, ...item }) => ({ ...item, status: 'Available' }));
      await supabase.from('instruments').insert(seedItems);
      console.log('✅ Successfully seeded instruments into Supabase!');
    }
  } catch (err) {
    console.warn('⚠️ Supabase auto-seed warning:', err.message);
  }
}

// Trigger auto-seed on load
autoSeedSupabaseIfEmpty();

const store = {
  // === LOG METHODS ===
  async getAllLogs() {
    if (isSupabaseConfigured && supabase) {
      try {
        const { data, error } = await supabase.from('checkout_logs').select('*').order('created_at', { ascending: false });
        if (!error && data) {
          localLogs = data;
          return data;
        }
      } catch (err) {}
    }
    return localLogs;
  },

  // === INSTRUMENT METHODS (Dynamically Merged with Active Logs) ===
  async getAllInstruments() {
    let rawInstruments = [...localInstruments];

    if (isSupabaseConfigured && supabase) {
      try {
        const { data, error } = await supabase.from('instruments').select('*').order('name');
        if (!error && data && data.length > 0) {
          rawInstruments = data;
        }
      } catch (err) {}
    }

    // Fetch active checkout logs to dynamically compute item availability
    const logs = await this.getAllLogs();
    const activeLogs = logs.filter(l => l.status === 'ACTIVE');

    const checkedOutAssetIds = new Set();
    const checkedOutUserMap = {};

    activeLogs.forEach(log => {
      (log.items || []).forEach(item => {
        const assetKey = String(item.asset_id || item.id);
        const idKey = String(item.id);
        checkedOutAssetIds.add(assetKey);
        checkedOutAssetIds.add(idKey);
        checkedOutUserMap[assetKey] = log.user_name;
        checkedOutUserMap[idKey] = log.user_name;
      });
    });

    // Merge status dynamically so availability is ALWAYS 100% accurate
    return rawInstruments.map(inst => {
      const isCheckedOut = checkedOutAssetIds.has(String(inst.asset_id)) || checkedOutAssetIds.has(String(inst.id));
      if (isCheckedOut) {
        return {
          ...inst,
          status: 'Checked Out',
          assigned_to: checkedOutUserMap[String(inst.asset_id)] || checkedOutUserMap[String(inst.id)] || 'Crew'
        };
      }
      return {
        ...inst,
        status: 'Available',
        assigned_to: null
      };
    });
  },

  async getInstrumentById(id) {
    const list = await this.getAllInstruments();
    return list.find(i => String(i.id) === String(id) || i.asset_id === id);
  },

  async createInstrument(itemData) {
    const newItem = {
      id: String(Date.now()),
      status: 'Available',
      assigned_to: null,
      ...itemData
    };
    localInstruments.unshift(newItem);

    if (isSupabaseConfigured && supabase) {
      try {
        const { data, error } = await supabase.from('instruments').insert([itemData]).select();
        if (!error && data && data.length > 0) return data[0];
      } catch (err) {}
    }
    return newItem;
  },

  async updateInstrument(id, updateFields) {
    const index = localInstruments.findIndex(i => String(i.id) === String(id) || i.asset_id === id);
    if (index !== -1) {
      localInstruments[index] = { ...localInstruments[index], ...updateFields };
    }

    if (isSupabaseConfigured && supabase) {
      try {
        const { data, error } = await supabase.from('instruments').update(updateFields).eq('id', id).select();
        if (!error && data && data.length > 0) return data[0];
      } catch (err) {}
    }
    return localInstruments[index] || null;
  },

  async deleteInstrument(id) {
    localInstruments = localInstruments.filter(i => String(i.id) !== String(id) && i.asset_id !== id);

    if (isSupabaseConfigured && supabase) {
      try {
        await supabase.from('instruments').delete().eq('id', id);
      } catch (err) {}
    }
    return true;
  },

  async createCheckoutLog(logData) {
    const validOutTime = (logData.out_time && !isNaN(new Date(logData.out_time).getTime()))
      ? new Date(logData.out_time).toISOString()
      : new Date().toISOString();

    const validReturnTime = (logData.expected_in_time && !isNaN(new Date(logData.expected_in_time).getTime()))
      ? new Date(logData.expected_in_time).toISOString()
      : new Date(Date.now() + 8 * 3600000).toISOString();

    const createdLog = {
      id: `log-${Date.now()}`,
      status: 'ACTIVE',
      actual_in_time: null,
      created_at: new Date().toISOString(),
      ...logData,
      out_time: validOutTime,
      expected_in_time: validReturnTime
    };
    localLogs.unshift(createdLog);

    if (isSupabaseConfigured && supabase) {
      try {
        const { data, error } = await supabase.from('checkout_logs').insert([{
          user_name: logData.user_name,
          user_email: logData.user_email || '',
          location_purpose: logData.location_purpose,
          out_time: validOutTime,
          expected_in_time: validReturnTime,
          status: 'ACTIVE',
          items: logData.items,
          return_notes: ''
        }]).select();

        if (error) {
          console.error('❌ Supabase checkout log insert error:', error.message || error);
        } else if (data && data.length > 0) {
          const itemAssetIds = logData.items.map(i => String(i.asset_id || i.id));
          await supabase
            .from('instruments')
            .update({ status: 'Checked Out', assigned_to: logData.user_name })
            .in('asset_id', itemAssetIds);

          localLogs[0] = data[0];
          return data[0];
        }
      } catch (err) {
        console.warn('⚠️ Supabase checkout log sync notice:', err.message);
      }
    }

    return createdLog;
  },

  async processCheckIn(logId, returnNotes) {
    const actualInTime = new Date().toISOString();

    let targetLog = localLogs.find(l => String(l.id) === String(logId));

    if (isSupabaseConfigured && supabase && !targetLog) {
      try {
        const { data: dbLog } = await supabase.from('checkout_logs').select('*').eq('id', logId).single();
        if (dbLog) targetLog = dbLog;
      } catch (err) {}
    }

    if (targetLog) {
      targetLog.status = 'RETURNED';
      targetLog.actual_in_time = actualInTime;
      targetLog.return_notes = returnNotes;

      const logIdx = localLogs.findIndex(l => String(l.id) === String(logId));
      if (logIdx !== -1) {
        localLogs[logIdx] = { ...targetLog };
      }
    }

    if (isSupabaseConfigured && supabase) {
      try {
        const { data: updatedLog } = await supabase
          .from('checkout_logs')
          .update({ status: 'RETURNED', actual_in_time: actualInTime, return_notes: returnNotes })
          .eq('id', logId)
          .select();

        if (targetLog && targetLog.items) {
          const itemAssetIds = targetLog.items.map(i => String(i.asset_id || i.id));
          await supabase
            .from('instruments')
            .update({ status: 'Available', assigned_to: null })
            .in('asset_id', itemAssetIds);
        }

        if (updatedLog && updatedLog.length > 0) return updatedLog[0];
      } catch (err) {
        console.warn('⚠️ Supabase checkin sync notice:', err.message);
      }
    }

    return targetLog || { id: logId, status: 'RETURNED' };
  },

  // === STAFF USER METHODS ===
  async getAllStaff() {
    if (isSupabaseConfigured && supabase) {
      try {
        const { data, error } = await supabase.from('staff_users').select('*');
        if (!error && data && data.length > 0) {
          localStaff = data;
          return data;
        }
      } catch (err) {}
    }
    return localStaff;
  },

  async createStaffUser(userData) {
    const newUser = { id: `usr-${Date.now()}`, ...userData };
    if (!localStaff.some(u => u.name.toLowerCase() === userData.name.toLowerCase())) {
      localStaff.push(newUser);
    }

    if (isSupabaseConfigured && supabase) {
      try {
        const payload = {
          name: userData.name,
          email: userData.email,
          role: userData.role || 'user',
          department: userData.department || 'Production',
          password: userData.password || '123456'
        };

        const { data, error } = await supabase.from('staff_users').insert([payload]).select();

        if (error) {
          console.warn('⚠️ Supabase staff_users insert notice:', error.message);
          // Retry without password field if column is missing in Supabase schema
          const fallbackPayload = {
            name: userData.name,
            email: userData.email,
            role: userData.role || 'user',
            department: userData.department || 'Production'
          };
          const { data: retryData, error: retryErr } = await supabase.from('staff_users').insert([fallbackPayload]).select();
          if (!retryErr && retryData && retryData.length > 0) {
            console.log('✅ Successfully saved staff user to Supabase Cloud Database!');
            return retryData[0];
          } else if (retryErr) {
            console.error('❌ Supabase staff_users retry insert error:', retryErr.message);
          }
        } else if (data && data.length > 0) {
          console.log('✅ Successfully saved staff user to Supabase Cloud Database!');
          return data[0];
        }
      } catch (err) {
        console.warn('⚠️ Supabase staff user insert notice:', err.message);
      }
    }
    return newUser;
  }
};

module.exports = store;
