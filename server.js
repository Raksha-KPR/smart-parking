// 1. Import modules FIRST
const express = require("express");
const mongoose = require("mongoose");

// 2. Initialize app
const app = express();

// 3. Middleware
app.use(express.json());

// 4. Routes
app.use("/api/slots", require("./routes/slotRoutes"));
app.use("/api/vehicles", require("./routes/vehicleRoutes"));

// 5. Direct MongoDB Connection (NO .env)
const uri = "mongodb://raksha:raksham@ac-0idoobs-shard-00-00.cqw75xq.mongodb.net:27017,ac-0idoobs-shard-00-01.cqw75xq.mongodb.net:27017,ac-0idoobs-shard-00-02.cqw75xq.mongodb.net:27017/parkingDB?ssl=true&replicaSet=atlas-80w534-shard-0&authSource=admin&retryWrites=true&w=majority";

mongoose.connect(uri)
.then(() => {
    console.log("MongoDB Connected");

    // 6. Start server
    app.listen(5000, () => {
        console.log("Server running on port 5000");
    });
})
.catch(err => {
    console.log("DB Error:", err.message);
});