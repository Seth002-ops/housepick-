const express = require('express');
const { auth, checkRole } = require('../middleware/auth');
const Transaction = require('../models/Transaction');
const User = require('../models/User');

const router = express.Router();

// Initiate payment
router.post('/initiate', auth, checkRole(['tenant']), async (req, res) => {
  try {
    const { landlordId, propertyId, amount, mpesaPhone } = req.body;
    
    if (!landlordId || !propertyId || !amount) {
      return res.status(400).json({ error: 'Missing required fields' });
    }
    
    // Calculate split
    const landlordShare = amount * 0.9;
    const platformShare = amount * 0.1;
    
    // Create transaction record
    const transaction = new Transaction({
      tenantId: req.userId,
      landlordId,
      propertyId,
      amount,
      landlordShare,
      platformShare,
      status: 'pending'
    });
    
    await transaction.save();
    
    // TODO: Integrate with Safaricom Daraja API for M-PESA payment
    console.log('Payment initiated:', {
      tenantId: req.userId,
      landlordId,
      amount,
      mpesaPhone
    });
    
    res.status(201).json({
      message: 'Payment initiated',
      transaction
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Withdraw funds (landlord only)
router.post('/withdraw', auth, checkRole(['landlord']), async (req, res) => {
  try {
    const { amount, mpesaNumber } = req.body;
    
    if (!amount || !mpesaNumber) {
      return res.status(400).json({ error: 'Amount and M-PESA number required' });
    }
    
    if (amount < 1000) {
      return res.status(400).json({ error: 'Minimum withdrawal amount is Ksh 1,000' });
    }
    
    // Check landlord balance
    const transactions = await Transaction.find({
      landlordId: req.userId,
      status: 'completed'
    });
    
    const totalBalance = transactions.reduce((sum, t) => sum + t.landlordShare, 0);
    
    if (totalBalance < amount) {
      return res.status(400).json({ error: 'Insufficient balance' });
    }
    
    // TODO: Integrate with Safaricom Daraja API for B2C payout
    console.log('Withdrawal initiated:', {
      landlordId: req.userId,
      amount,
      mpesaNumber
    });
    
    res.json({
      message: 'Withdrawal request submitted',
      estimatedTime: '1-2 hours'
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Get payment history
router.get('/history/:userId', auth, async (req, res) => {
  try {
    let query;
    
    if (req.userRole === 'tenant') {
      query = { tenantId: req.userId };
    } else if (req.userRole === 'landlord') {
      query = { landlordId: req.userId };
    } else {
      query = {};
    }
    
    const transactions = await Transaction.find(query)
      .populate('tenantId', 'name email')
      .populate('landlordId', 'name email')
      .populate('propertyId', 'title');
    
    res.json(transactions);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;
