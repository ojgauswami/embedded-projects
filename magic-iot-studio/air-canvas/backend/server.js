const express = require('express');
const cors = require('cors');
const { createClient } = require('@supabase/supabase-js');

const app = express();
app.use(cors());
app.use(express.json({ limit: '10mb' }));

// supabase setup (get free account at supabase.com)
const supabaseUrl = process.env.SUPABASE_URL || 'https://demo.supabase.co';
const supabaseKey = process.env.SUPABASE_KEY || 'demo-key';
const supabase = createClient(supabaseUrl, supabaseKey);

// save drawing
app.post('/api/drawings', async (req, res) => {
  try {
    const { image_data, title } = req.body;
    
    if (supabaseKey === 'demo-key') {
      // simulated save
      console.log('simulated save:', title);
      res.json({ success: true, id: Date.now() });
    } else {
      // real save to supabase
      const { data, error } = await supabase
        .from('drawings')
        .insert([{ image_data, title, created_at: new Date() }]);
      
      if (error) throw error;
      res.json({ success: true, data });
    }
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// get all drawings
app.get('/api/drawings', async (req, res) => {
  try {
    if (supabaseKey === 'demo-key') {
      // simulated data
      res.json([
        { id: 1, title: 'Drawing 1', created_at: new Date() },
        { id: 2, title: 'Drawing 2', created_at: new Date() }
      ]);
    } else {
      const { data, error } = await supabase
        .from('drawings')
        .select('*')
        .order('created_at', { ascending: false });
      
      if (error) throw error;
      res.json(data);
    }
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// health check
app.get('/health', (req, res) => {
  res.json({ status: 'ok' });
});

const PORT = process.env.PORT || 3002;
app.listen(PORT, () => {
  console.log(`air canvas backend running on port ${PORT}`);
});
