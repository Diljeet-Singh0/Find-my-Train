import mongoose from "mongoose";

const stationSchema = new mongoose.Schema({
  station_code: {
    type: String,
    required: true,
    unique: true,
  },
  station_name: {
    type: String,
    required: true,
  },
});



const statusSchema = new mongoose.Schema({
  train_number: { type: String, required: true },
  current_station: String,
  next_station: String,
  status: String,
  eta_next_station: String
});

const Status = mongoose.models.Status || mongoose.model("Status", statusSchema);

export default Status;
