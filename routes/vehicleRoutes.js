// const express = require("express");
// const router = express.Router();
// const vehicleController = require("../controllers/vehicleController");

// // Step 8 route
// router.post("/entry", vehicleController.parkVehicle);

// module.exports = router;

// router.put("/exit/:numberPlate", vehicleController.exitVehicle);

// // STEP 10 routes

// // Get all parked vehicles
// router.get("/parked", vehicleController.getParkedVehicles);

// // Get full history
// router.get("/history", vehicleController.getParkingHistory);

// // Get vehicle by number plate
// router.get("/:numberPlate", vehicleController.getVehicleByNumber);

const express = require("express");
const router = express.Router();
const vehicleController = require("../controllers/vehicleController");

// ✅ Vehicle Entry
router.post("/park", vehicleController.parkVehicle);

// ✅ Vehicle Exit
router.put("/exit/:numberPlate", vehicleController.exitVehicle);

// ✅ Get all parked vehicles
router.get("/", vehicleController.getParkedVehicles);

// ✅ Get full history
router.get("/history", vehicleController.getParkingHistory);

// ✅ Get vehicle by number plate
router.get("/:numberPlate", vehicleController.getVehicleByNumber);

// ✅ Export at END (IMPORTANT)
module.exports = router;

