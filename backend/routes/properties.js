const express = require('express');
const { auth, checkRole } = require('../middleware/auth');
const Property = require('../models/Property');

const router = express.Router();

// Get all properties
router.get('/', async (req, res) => {
  try {
    const properties = await Property.find({ available: true })
      .populate('landlordId', 'name phone email');
    res.json(properties);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Get single property
router.get('/:id', async (req, res) => {
  try {
    const property = await Property.findById(req.params.id)
      .populate('landlordId', 'name phone email');
    if (!property) {
      return res.status(404).json({ error: 'Property not found' });
    }
    res.json(property);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Create property (landlord only)
router.post('/', auth, checkRole(['landlord']), async (req, res) => {
  try {
    const { title, description, location, price, amenities } = req.body;
    
    const property = new Property({
      landlordId: req.userId,
      title,
      description,
      location,
      price,
      amenities: amenities || []
    });
    
    await property.save();
    res.status(201).json({
      message: 'Property created successfully',
      property
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Update property (landlord only)
router.put('/:id', auth, checkRole(['landlord']), async (req, res) => {
  try {
    const property = await Property.findById(req.params.id);
    
    if (!property) {
      return res.status(404).json({ error: 'Property not found' });
    }
    
    if (property.landlordId.toString() !== req.userId) {
      return res.status(403).json({ error: 'Not authorized to update this property' });
    }
    
    const { title, description, location, price, available, amenities } = req.body;
    
    if (title) property.title = title;
    if (description) property.description = description;
    if (location) property.location = location;
    if (price) property.price = price;
    if (available !== undefined) property.available = available;
    if (amenities) property.amenities = amenities;
    
    await property.save();
    res.json({
      message: 'Property updated successfully',
      property
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Delete property (landlord only)
router.delete('/:id', auth, checkRole(['landlord']), async (req, res) => {
  try {
    const property = await Property.findById(req.params.id);
    
    if (!property) {
      return res.status(404).json({ error: 'Property not found' });
    }
    
    if (property.landlordId.toString() !== req.userId) {
      return res.status(403).json({ error: 'Not authorized to delete this property' });
    }
    
    await Property.findByIdAndDelete(req.params.id);
    res.json({ message: 'Property deleted successfully' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;
