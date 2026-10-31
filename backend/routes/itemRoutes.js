const express = require('express');
const router = express.Router();
const { upload } = require('../middleware/upload');
const {
  getItems,
  getLostItems,
  getFoundItems,
  getItemById,
  createItem,
  updateItem,
  deleteItem,
} = require('../controllers/itemController');

// Order matters: specific routes ('/lost', '/found') must come before '/:id'
router.get('/', getItems);
router.get('/lost', getLostItems);
router.get('/found', getFoundItems);
router.get('/:id', getItemById);

router.post('/', upload.single('image'), createItem);
router.put('/:id', upload.single('image'), updateItem);
router.delete('/:id', deleteItem);

module.exports = router;
