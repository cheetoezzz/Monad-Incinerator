// backend/database.js
const sqlite3 = require('sqlite3').verbose();
const path = require('path');

const dbPath = process.env.DATABASE_PATH || './burns.db';
const db = new sqlite3.Database(dbPath);

// Initialize database
const initDatabase = () => {
  db.serialize(() => {
    db.run(`
      CREATE TABLE IF NOT EXISTS burns (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        wallet_address TEXT NOT NULL,
        token_name TEXT NOT NULL,
        token_symbol TEXT NOT NULL,
        amount TEXT NOT NULL,
        tx_hash TEXT,
        timestamp DATETIME DEFAULT CURRENT_TIMESTAMP
      )
    `);

    console.log('✅ Database initialized');
  });
};

// Record a burn transaction
const recordBurn = ({ walletAddress, tokenName, tokenSymbol, amount, txHash }) => {
  return new Promise((resolve, reject) => {
    const stmt = db.prepare(`
      INSERT INTO burns (wallet_address, token_name, token_symbol, amount, tx_hash)
      VALUES (?, ?, ?, ?, ?)
    `);

    stmt.run(walletAddress, tokenName, tokenSymbol, amount, txHash, function(err) {
      if (err) {
        reject(err);
      } else {
        resolve(this.lastID);
      }
    });

    stmt.finalize();
  });
};

// Get burns by wallet address
const getBurnsByWallet = (walletAddress) => {
  return new Promise((resolve, reject) => {
    db.all(
      'SELECT * FROM burns WHERE wallet_address = ? ORDER BY timestamp DESC',
      [walletAddress],
      (err, rows) => {
        if (err) {
          reject(err);
        } else {
          resolve(rows);
        }
      }
    );
  });
};

// Get statistics
const getStats = () => {
  return new Promise((resolve, reject) => {
    db.get(
      `SELECT 
        COUNT(*) as total_burns,
        COUNT(DISTINCT wallet_address) as unique_wallets,
        COUNT(DISTINCT token_symbol) as unique_tokens
      FROM burns`,
      (err, row) => {
        if (err) {
          reject(err);
        } else {
          resolve({
            totalBurns: row.total_burns || 0,
            uniqueWallets: row.unique_wallets || 0,
            uniqueTokens: row.unique_tokens || 0
          });
        }
      }
    );
  });
};

// Get recent burns
const getRecentBurns = (limit = 10) => {
  return new Promise((resolve, reject) => {
    db.all(
      'SELECT * FROM burns ORDER BY timestamp DESC LIMIT ?',
      [limit],
      (err, rows) => {
        if (err) {
          reject(err);
        } else {
          resolve(rows);
        }
      }
    );
  });
};

module.exports = {
  initDatabase,
  recordBurn,
  getBurnsByWallet,
  getStats,
  getRecentBurns
};