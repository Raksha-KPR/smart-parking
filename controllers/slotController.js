const Slot = require("../models/Slot");

// STEP 7: Initialize Slots
exports.createSlots = async (req, res) => {
    try {
        const { totalSlots } = req.body;

        if (!totalSlots) {
            return res.status(400).json({ msg: "Total slots required" });
        }

        let slots = [];
        for (let i = 1; i <= totalSlots; i++) {
            slots.push({ slotNumber: i });
        }

        await Slot.insertMany(slots);

        res.json({ message: "Slots created successfully" });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

// STEP 7: Get All Slots
exports.getSlots = async (req, res) => {
    try {
        const slots = await Slot.find().sort({ slotNumber: 1 });
        res.json(slots);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};