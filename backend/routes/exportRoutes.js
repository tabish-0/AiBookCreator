const express = require('express');
const router = express.Router()
const {exportsAsPDF ,exportAsDocument } = require('../controllers/exportController');
const {protect} = require('../middlewares/authMiddleware');

router.get("/:id/pdf",protect,exportsAsPDF);
router.get("/:id/doc",protect,exportAsDocument);

module.exports = router;