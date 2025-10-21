// backend/server.js
const express = require('express');
const cors = require('cors');
require('dotenv').config();
const { initDatabase, recordBurn, getBurnsByWallet, getStats, getRecentBurns } = require('./database');

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());

// Initialize database
initDatabase();

// Routes
app.get('/', (req, res) => {
  res.json({ message: 'Monad Incinerator API' });
});

// Get statistics
app.get('/api/stats', async (req, res) => {
  try {
    const stats = await getStats();
    res.json({
      success: true,
      data: stats
    });
  } catch (error) {
    res.status(500).json({ 
      success: false, 
      error: error.message 
    });
  }
});

// Record a burn
app.post('/api/burn', async (req, res) => {
  try {
    const { walletAddress, tokenName, tokenSymbol, amount, txHash } = req.body;
    
    if (!walletAddress || !tokenName || !tokenSymbol || !amount) {
      return res.status(400).json({ 
        success: false, 
        error: 'Missing required fields' 
      });
    }

    const burnId = await recordBurn({
      walletAddress,
      tokenName,
      tokenSymbol,
      amount,
      txHash
    });

    res.json({
      success: true,
      data: { burnId, message: 'Burn recorded successfully' }
    });
  } catch (error) {
    res.status(500).json({ 
      success: false, 
      error: error.message 
    });
  }
});

// Get burns by wallet address
app.get('/api/burns/:wallet', async (req, res) => {
  try {
    const { wallet } = req.params;
    const burns = await getBurnsByWallet(wallet);
    
    res.json({
      success: true,
      data: burns
    });
  } catch (error) {
    res.status(500).json({ 
      success: false, 
      error: error.message 
    });
  }
});

// Get recent burns
app.get('/api/recent-burns', async (req, res) => {
  try {
    const burns = await getRecentBurns();
    res.json({
      success: true,
      data: burns
    });
  } catch (error) {
    res.status(500).json({ 
      success: false, 
      error: error.message 
    });
  }
});

// Start server
app.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
  console.log(`📊 API endpoints available at http://localhost:${PORT}/api`);
});