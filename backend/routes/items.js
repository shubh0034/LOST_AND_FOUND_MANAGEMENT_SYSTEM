const express = require('express');
const Item = require('../models/Item');
const auth = require('../middleware/auth');

const router = express.Router();

// Add item
router.post('/items', auth, async (req, res) => {
  try {
    const { itemName, description, type, location, date, contactInfo, category } = req.body;

    if (!itemName || !description || !type || !location || !date || !contactInfo || !category) {
      return res.status(400).json({ message: 'Please provide all required fields' });
    }

    const item = new Item({
      itemName,
      description,
      type,
      location,
      date,
      contactInfo,
      category,
      student: req.student.student.id
    });

    await item.save();
    await item.populate('student', 'name email');

    res.status(201).json({ message: 'Item added successfully', item });
  } catch (err) {
    console.error(err.message);
    res.status(500).json({ message: 'Server error' });
  }
});

// Get all items
router.get('/items', async (req, res) => {
  try {
    const items = await Item.find().populate('student', 'name email contactInfo');
    res.json(items);
  } catch (err) {
    console.error(err.message);
    res.status(500).json({ message: 'Server error' });
  }
});

// Get item by ID
router.get('/items/:id', async (req, res) => {
  try {
    const item = await Item.findById(req.params.id).populate('student', 'name email contactInfo');
    
    if (!item) {
      return res.status(404).json({ message: 'Item not found' });
    }

    res.json(item);
  } catch (err) {
    console.error(err.message);
    res.status(500).json({ message: 'Server error' });
  }
});

// Update item (only by owner)
router.put('/items/:id', auth, async (req, res) => {
  try {
    const { itemName, description, type, location, date, contactInfo, category } = req.body;

    let item = await Item.findById(req.params.id);

    if (!item) {
      return res.status(404).json({ message: 'Item not found' });
    }

    // Check if user owns the item
    if (item.student.toString() !== req.student.student.id) {
      return res.status(403).json({ message: 'Not authorized to update this item' });
    }

    if (itemName) item.itemName = itemName;
    if (description) item.description = description;
    if (type) item.type = type;
    if (location) item.location = location;
    if (date) item.date = date;
    if (contactInfo) item.contactInfo = contactInfo;
    if (category) item.category = category;

    await item.save();
    await item.populate('student', 'name email');

    res.json({ message: 'Item updated successfully', item });
  } catch (err) {
    console.error(err.message);
    res.status(500).json({ message: 'Server error' });
  }
});

// Delete item (only by owner)
router.delete('/items/:id', auth, async (req, res) => {
  try {
    const item = await Item.findById(req.params.id);

    if (!item) {
      return res.status(404).json({ message: 'Item not found' });
    }

    // Check if user owns the item
    if (item.student.toString() !== req.student.student.id) {
      return res.status(403).json({ message: 'Not authorized to delete this item' });
    }

    await Item.findByIdAndDelete(req.params.id);

    res.json({ message: 'Item deleted successfully' });
  } catch (err) {
    console.error(err.message);
    res.status(500).json({ message: 'Server error' });
  }
});

// Search items by name or category
router.get('/search', async (req, res) => {
  try {
    const { name, category, type } = req.query;

    let query = {};

    if (name) {
      query.itemName = { $regex: name, $options: 'i' };
    }

    if (category) {
      query.category = { $regex: category, $options: 'i' };
    }

    if (type) {
      query.type = type;
    }

    const items = await Item.find(query).populate('student', 'name email contactInfo');

    res.json(items);
  } catch (err) {
    console.error(err.message);
    res.status(500).json({ message: 'Server error' });
  }
});

// Get user's own items
router.get('/my-items', auth, async (req, res) => {
  try {
    const items = await Item.find({ student: req.student.student.id }).populate('student', 'name email');
    res.json(items);
  } catch (err) {
    console.error(err.message);
    res.status(500).json({ message: 'Server error' });
  }
});

module.exports = router;
