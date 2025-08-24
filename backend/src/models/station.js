// backend/src/models/station.js
import mongoose from "mongoose";

// Define the schema
const stationSchema = new mongoose.Schema({
  station_code: {
    type: String,
    required: true,
    unique: true,   // ensures no duplicate station codes
    trim: true      // removes leading/trailing spaces
  },
  station_name: {
    type: String,
    required: true,
    trim: true
  }
});

// Check if model already exists to avoid OverwriteModelError
const Station = mongoose.models.Station || mongoose.model("Station", stationSchema);

export default Station;
