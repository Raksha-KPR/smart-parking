const Vehicle = require("../models/Vehicle");
const Slot = require("../models/Slot");

// STEP 8: Vehicle Entry
exports.parkVehicle = async (req, res) => {
    try {
        const { numberPlate } = req.body;

        if (!numberPlate) {
            return res.status(400).json({ msg: "Number plate required" });
        }

        const existing = await Vehicle.findOne({
            numberPlate,
            status: "parked"
        });

        if (existing) {
            return res.status(400).json({ msg: "Vehicle already parked" });
        }

        const slot = await Slot.findOne({ isOccupied: false })
                               .sort({ slotNumber: 1 });

        if (!slot) {
            return res.status(400).json({ msg: "No slots available" });
        }

        slot.isOccupied = true;
        await slot.save();

        const vehicle = await Vehicle.create({
            numberPlate,
            slotNumber: slot.slotNumber,
            entryTime: new Date()
        });

        res.json(vehicle);

    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

// STEP 9: Vehicle Exit
exports.exitVehicle = async (req, res) => {
    try {
        const { numberPlate } = req.params;

        const vehicle = await Vehicle.findOne({
            numberPlate,
            status: "parked"
        });

        if (!vehicle) {
            return res.status(404).json({ msg: "Vehicle not found or already exited" });
        }

        vehicle.exitTime = new Date();
        vehicle.status = "exited";
        await vehicle.save();

        const slot = await Slot.findOne({ slotNumber: vehicle.slotNumber });

        if (slot) {
            slot.isOccupied = false;
            await slot.save();
        }

        res.json({ message: "Vehicle exited successfully" });

    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

// STEP 10: Tracking APIs
exports.getParkedVehicles = async (req, res) => {
    try {
        const vehicles = await Vehicle.find({ status: "parked" });
        res.json(vehicles);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

exports.getParkingHistory = async (req, res) => {
    try {
        const vehicles = await Vehicle.find();
        res.json(vehicles);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

exports.getVehicleByNumber = async (req, res) => {
    try {
        const { numberPlate } = req.params;

        const vehicle = await Vehicle.findOne({ numberPlate });

        if (!vehicle) {
            return res.status(404).json({ msg: "Vehicle not found" });
        }

        res.json(vehicle);

    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};