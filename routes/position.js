'use strict';

const express = require('express');
const router = express.Router();
const PositionController = require('../controllers/position');

router.get('/', PositionController.index);
router.get('/:id', PositionController.show);
router.post('/', PositionController.store);
router.put('/:id', PositionController.update);
router.delete('/:id', PositionController.delete);

module.exports = router;