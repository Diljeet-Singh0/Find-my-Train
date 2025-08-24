import mongoose from "mongoose";
import dotenv from "dotenv";
import connectDB from "./src/config/db.js";

import Train from "./src/models/train.js";
import Station from "./src/models/station.js";
import Status from "./src/models/status.js";

dotenv.config();

const seedData = async () => {
  try {
    await connectDB();

    // Clear existing data
    await Train.deleteMany({});
    await Station.deleteMany({});
    await Status.deleteMany({});

    // Stations
    const stations = [
      { station_code: "NDLS", station_name: "New Delhi" },
      { station_code: "BCT", station_name: "Mumbai Central" },
      { station_code: "CNB", station_name: "Kanpur Central" },
      { station_code: "HWH", station_name: "Howrah Junction" },
      { station_code: "MAS", station_name: "Chennai Central" }
    ];

    await Station.insertMany(stations);

    // Trains
    const trains = [
      {
        train_number: "12001",
        name: "Shatabdi Express",
        route: [
          { station_code: "NDLS", station_name: "New Delhi", arrival: "06:00", departure: "06:10" },
          { station_code: "CNB", station_name: "Kanpur Central", arrival: "09:00", departure: "09:05" },
          { station_code: "BCT", station_name: "Mumbai Central", arrival: "18:00", departure: "18:05" }
        ]
      },
      {
        train_number: "12951",
        name: "Rajdhani Express",
        route: [
          { station_code: "NDLS", station_name: "New Delhi", arrival: "07:00", departure: "07:10" },
          { station_code: "HWH", station_name: "Howrah Junction", arrival: "17:00", departure: "17:05" },
          { station_code: "MAS", station_name: "Chennai Central", arrival: "23:00", departure: "23:05" }
        ]
      }
    ];

    await Train.insertMany(trains);

    // Status
    const statuses = [
      { train_number: "12001", current_station: "NDLS", next_station: "CNB", status: "On Time", eta_next_station: "09:00" },
      { train_number: "12951", current_station: "NDLS", next_station: "HWH", status: "Delayed", eta_next_station: "17:30" }
    ];

    await Status.insertMany(statuses);

    console.log("✅ Data Seeded Successfully");
    process.exit();
  } catch (error) {
    console.error(error);
    process.exit(1);
  }
};

seedData();
