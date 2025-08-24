// backend/src/models/train.js
import mongoose from "mongoose";  // only once at the top

const trainSchema = new mongoose.Schema({
  train_number: { type: String, required: true, unique: true },
  name: { type: String, required: true },
  route: [
    {
      station_code: { type: String, required: true },
      station_name: { type: String, required: true },
      arrival: String,
      departure: String
    }
  ]
});

// Prevent OverwriteModelError
const Train = mongoose.models.Train || mongoose.model("Train", trainSchema);

export default Train;
