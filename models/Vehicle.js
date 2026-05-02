const mongoose = require("mongoose");

const vehicleSchema = new mongoose.Schema({
    numberPlate: { type: String, required: true },
    slotNumber: Number,
    entryTime: Date,
    exitTime: Date,
    status: { type: String, enum: ["parked", "exited"], default: "parked" }
});

module.exports = mongoose.model("Vehicle", vehicleSchema);