// server.js
const express = require('express');
const cors = require('cors');
const fs = require('fs');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3001;

// Middleware
app.use(cors());
app.use(express.json());

// Data file path
const dataPath = path.join(__dirname, 'data.json');

// Helper function to read data
const readData = () => {
  try {
    const data = fs.readFileSync(dataPath, 'utf8');
    return JSON.parse(data);
  } catch (error) {
    // If file doesn't exist, create default data
    const defaultData = { count: 0, totalClicks: 0 };
    fs.writeFileSync(dataPath, JSON.stringify(defaultData, null, 2));
    return defaultData;
  }
};

// Helper function to write data
const writeData = (data) => {
  fs.writeFileSync(dataPath, JSON.stringify(data, null, 2));
};

// GET endpoint to fetch the current count
app.get('/api/count', (req, res) => {
  try {
    const data = readData();
    res.json({ count: data.count, totalClicks: data.totalClicks });
  } catch (error) {
    res.status(500).json({ error: 'Failed to read count' });
  }
});

// POST endpoint to update the count
app.post('/api/count', (req, res) => {
  try {
    const { count } = req.body;
    const data = readData();
    
    data.count = count;
    data.totalClicks += 1;
    data.lastUpdated = new Date().toISOString();
    
    writeData(data);
    
    res.json({ success: true, count: data.count, totalClicks: data.totalClicks });
  } catch (error) {
    res.status(500).json({ error: 'Failed to update count' });
  }
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});