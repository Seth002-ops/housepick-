const express = require('express');
const { auth, checkRole } = require('../middleware/auth');
const Transaction = require('../models/Transaction');
const Property = require('../models/Property');

const router = express.Router();

// Get tenant dashboard
router.get('/tenant', auth, checkRole(['tenant']), async (req, res) => {
  try {
    // Get booking history
    const bookings = await Transaction.find({ tenantId: req.userId })
      .populate('propertyId')
      .populate('landlordId', 'name email phone');
    
    // Get total spent
    const totalSpent = bookings.reduce((sum, t) => sum + t.amount, 0);
    
    res.json({
      bookings,
      totalSpent,
      bookingCount: bookings.length
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Get landlord dashboard
router.get('/landlord', auth, checkRole(['landlord']), async (req, res) => {
  try {
    // Get earnings
    const transactions = await Transaction.find({
      landlordId: req.userId,
      status: 'completed'
    });
    
    // Get properties
    const properties = await Property.find({ landlordId: req.userId });
    
    // Calculate totals
    const totalEarned = transactions.reduce((sum, t) => sum + t.landlordShare, 0);
    const thisMonth = transactions
      .filter(t => {
        const transDate = new Date(t.createdAt);
        const now = new Date();
        return transDate.getMonth() === now.getMonth() && 
               transDate.getFullYear() === now.getFullYear();
      })
      .reduce((sum, t) => sum + t.landlordShare, 0);
    
    res.json({
      totalEarned,
      thisMonth,
      propertyCount: properties.length,
      transactionCount: transactions.length,
      properties,
      recentTransactions: transactions.slice(-5).reverse()
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Get admin dashboard
router.get('/admin', auth, checkRole(['admin']), async (req, res) => {
  try {
    // Get all transactions
    const transactions = await Transaction.find();
    
    // Calculate commission
    const totalCommission = transactions.reduce((sum, t) => sum + t.platformShare, 0);
    const thisMonth = transactions
      .filter(t => {
        const transDate = new Date(t.createdAt);
        const now = new Date();
        return transDate.getMonth() === now.getMonth() && 
               transDate.getFullYear() === now.getFullYear();
      })
      .reduce((sum, t) => sum + t.platformShare, 0);
    
    res.json({
      totalCommission,
      thisMonth,
      transactionCount: transactions.length,
      pendingPayouts: transactions.filter(t => t.status === 'pending').length
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;
