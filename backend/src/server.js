import express from "express";
import cors from "cors";
import morgan from "morgan";
import dotenv from "dotenv";
import path from "path";
import connectDB from "./config/db.js";

import trainRoutes from "./routes/trainRoutes.js";
import stationRoutes from "./routes/stationRoutes.js";


import Train from "./models/train.js";
import Station from "./models/station.js";
import Status from "./models/status.js";


import { fileURLToPath } from "url";
import fs from "fs";

dotenv.config();
const app = express();
const PORT = process.env.PORT || 5000;

//middlewares
app.use(cors());
app.use(morgan("dev")); // all http requests logs in console
app.use(express.json());



app.get("/", (req, res) => {
  res.send("API is running...");
});

app.get("/api/trains", async (req, res) => {
  try {
    const trains = await Train.find({});
    res.json(trains);
  } catch (error) {
    res.status(500).json({ message: "Server Error", error: error.message });
  }
});

// search trains by from & to station codes
app.get("/api/trains/search", async (req, res) => {
  try {
    const { from, to } = req.query;
    if (!from || !to) return res.status(400).json({ message: "from & to required" });

    const trains = await Train.find({
      "route.station_code": { $all: [from.toUpperCase(), to.toUpperCase()] }
    });

    // optional: filter trains where 'from' comes before 'to' in route
    const filtered = trains.filter(train => {
      const routeCodes = train.route.map(r => r.station_code);
      return routeCodes.indexOf(from.toUpperCase()) < routeCodes.indexOf(to.toUpperCase());
    });

    res.json(filtered);
  } catch (error) {
    res.status(500).json({ message: "Server Error", error: error.message });
  }
});


app.get("/api/trains/:train_number", async (req, res) => {
  try {
    const train = await Train.findOne({ train_number: req.params.train_number });
    if (!train) return res.status(404).json({ message: "Train not found" });
    res.json(train);
  } catch (error) {
    res.status(500).json({ message: "Server Error", error: error.message });
  }
});


app.get("/api/trains/:train_number/status", async (req, res) => {
  try {
    const trainStatus = await Status.findOne({ train_number: req.params.train_number });
    if (!trainStatus) return res.status(404).json({ message: "Status not found" });
    res.json(trainStatus);
  } catch (error) {
    res.status(500).json({ message: "Server Error", error: error.message });
  }
});


app.get("/api/stations/:station_code", async (req, res) => {
  try {
    const code = req.params.station_code.toUpperCase();
    const trains = await Train.find({ "route.station_code": code });
    res.json(trains);
  } catch (error) {
    res.status(500).json({ message: "Server Error", error: error.message });
  }
});


// get all stations
app.get("/api/stations", async (req, res) => {
  try {
    const stations = await Station.find({});
    res.json(stations);
  } catch (error) {
    res.status(500).json({ message: "Server Error", error: error.message });
  }
});

// search stations by query
app.get("/api/stations/search", async (req, res) => {
  try {
    const q = req.query.q || "";
    const stations = await Station.find({
      $or: [
        { station_name: { $regex: q, $options: "i" } },
        { station_code: { $regex: q, $options: "i" } }
      ]
    });
    res.json(stations);
  } catch (error) {
    res.status(500).json({ message: "Server Error", error: error.message });
  }
});

app.use("/api/trains", trainRoutes);
app.use("/api/stations", stationRoutes);

// connect to MongoDB
connectDB();





// start server
app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
