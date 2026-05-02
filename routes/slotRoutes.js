const express = require("express");
const router = express.Router();
const slotController = require("../controllers/slotController");

// Routes for Step 7
router.post("/create", slotController.createSlots);
router.get("/", slotController.getSlots);

module.exports = router;