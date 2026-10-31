const Item = require('../models/Item');
const { cloudinary } = require('../middleware/upload');

// Helper to build a search/filter query from req.query
function buildQuery(req, extraFilter = {}) {
  const query = { ...extraFilter };

  if (req.query.type && ['lost', 'found'].includes(req.query.type)) {
    query.type = req.query.type;
  }

  if (req.query.location) {
    query.location = { $regex: req.query.location, $options: 'i' };
  }

  if (req.query.search) {
    const search = req.query.search.trim();
    if (search) {
      query.$or = [
        { itemName: { $regex: search, $options: 'i' } },
        { location: { $regex: search, $options: 'i' } },
        { description: { $regex: search, $options: 'i' } },
      ];
    }
  }

  return query;
}

// GET /api/items  (supports ?type=lost|found & ?search= & ?location=)
exports.getItems = async (req, res) => {
  try {
    const query = buildQuery(req);
    const items = await Item.find(query).sort({ createdAt: -1 });
    res.json({ success: true, count: items.length, data: items });
  } catch (err) {
    console.error('getItems error:', err.message);
    res.status(500).json({ success: false, message: 'Something went wrong. Please try again.' });
  }
};

// GET /api/items/lost
exports.getLostItems = async (req, res) => {
  try {
    const query = buildQuery(req, { type: 'lost' });
    const items = await Item.find(query).sort({ createdAt: -1 });
    res.json({ success: true, count: items.length, data: items });
  } catch (err) {
    console.error('getLostItems error:', err.message);
    res.status(500).json({ success: false, message: 'Something went wrong. Please try again.' });
  }
};

// GET /api/items/found
exports.getFoundItems = async (req, res) => {
  try {
    const query = buildQuery(req, { type: 'found' });
    const items = await Item.find(query).sort({ createdAt: -1 });
    res.json({ success: true, count: items.length, data: items });
  } catch (err) {
    console.error('getFoundItems error:', err.message);
    res.status(500).json({ success: false, message: 'Something went wrong. Please try again.' });
  }
};

// GET /api/items/:id
exports.getItemById = async (req, res) => {
  try {
    const item = await Item.findById(req.params.id);
    if (!item) {
      return res.status(404).json({ success: false, message: 'Item not found.' });
    }
    res.json({ success: true, data: item });
  } catch (err) {
    if (err.name === 'CastError') {
      return res.status(400).json({ success: false, message: 'Invalid item ID.' });
    }
    console.error('getItemById error:', err.message);
    res.status(500).json({ success: false, message: 'Something went wrong. Please try again.' });
  }
};

// POST /api/items
exports.createItem = async (req, res) => {
  try {
    const { type, itemName, description, location, date, contact } = req.body;

    if (!req.file) {
      return res.status(400).json({ success: false, message: 'Please upload a photo.' });
    }
    if (!type || !['lost', 'found'].includes(type)) {
      return res.status(400).json({ success: false, message: 'Please specify whether the item was lost or found.' });
    }
    if (!itemName) {
      return res.status(400).json({ success: false, message: 'Please enter the item name.' });
    }
    if (!location) {
      return res.status(400).json({ success: false, message: 'Please enter a location.' });
    }
    if (!date) {
      return res.status(400).json({ success: false, message: 'Please enter a date.' });
    }
    if (!contact) {
      return res.status(400).json({ success: false, message: 'Please enter contact information.' });
    }

    const item = await Item.create({
      type,
      itemName,
      description,
      location,
      date,
      contact,
      imageUrl: req.file.path, // Cloudinary secure URL
      imagePublicId: req.file.filename, // Cloudinary public_id
    });

    res.status(201).json({ success: true, message: 'Item posted successfully!', data: item });
  } catch (err) {
    console.error('createItem error:', err.message);
    if (err.name === 'ValidationError') {
      const firstError = Object.values(err.errors)[0].message;
      return res.status(400).json({ success: false, message: firstError });
    }
    res.status(500).json({ success: false, message: 'Something went wrong. Please try again.' });
  }
};

// PUT /api/items/:id
exports.updateItem = async (req, res) => {
  try {
    const item = await Item.findById(req.params.id);
    if (!item) {
      return res.status(404).json({ success: false, message: 'Item not found.' });
    }

    const { type, itemName, description, location, date, contact } = req.body;

    if (type) item.type = type;
    if (itemName) item.itemName = itemName;
    if (description !== undefined) item.description = description;
    if (location) item.location = location;
    if (date) item.date = date;
    if (contact) item.contact = contact;

    // If a new photo was uploaded, replace the old one
    if (req.file) {
      if (item.imagePublicId) {
        await cloudinary.uploader.destroy(item.imagePublicId).catch(() => {});
      }
      item.imageUrl = req.file.path;
      item.imagePublicId = req.file.filename;
    }

    await item.save();
    res.json({ success: true, message: 'Item updated successfully!', data: item });
  } catch (err) {
    if (err.name === 'CastError') {
      return res.status(400).json({ success: false, message: 'Invalid item ID.' });
    }
    console.error('updateItem error:', err.message);
    if (err.name === 'ValidationError') {
      const firstError = Object.values(err.errors)[0].message;
      return res.status(400).json({ success: false, message: firstError });
    }
    res.status(500).json({ success: false, message: 'Something went wrong. Please try again.' });
  }
};

// DELETE /api/items/:id
exports.deleteItem = async (req, res) => {
  try {
    const item = await Item.findById(req.params.id);
    if (!item) {
      return res.status(404).json({ success: false, message: 'Item not found.' });
    }

    if (item.imagePublicId) {
      await cloudinary.uploader.destroy(item.imagePublicId).catch(() => {});
    }

    await item.deleteOne();
    res.json({ success: true, message: 'Item deleted successfully.' });
  } catch (err) {
    if (err.name === 'CastError') {
      return res.status(400).json({ success: false, message: 'Invalid item ID.' });
    }
    console.error('deleteItem error:', err.message);
    res.status(500).json({ success: false, message: 'Something went wrong. Please try again.' });
  }
};
