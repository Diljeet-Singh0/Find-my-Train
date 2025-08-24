import express from "express";
import Train from "../models/train.js";
import Status from "../models/status.js";

const router = express.Router();

// GET /api/trains  -> all trains
router.get("/", async (req, res) => {
  try {
    const trains = await Train.find({});
    res.json(trains);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// GET /api/trains/search?from=NDLS&to=CNB
router.get("/search", async (req, res) => {
  try {
    const { from, to } = req.query;
    if (!from || !to) return res.status(400).json({ message: "from & to required" });

    const upFrom = from.toUpperCase();
    const upTo = to.toUpperCase();

    const trains = await Train.find({
      "route.station_code": { $all: [upFrom, upTo] },
    });

    const filtered = trains.filter(t => {
      const codes = t.route.map(r => r.station_code);
      return codes.indexOf(upFrom) < codes.indexOf(upTo);
    });

    res.json(filtered);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// GET /api/trains/:train_number  -> single train
router.get("/:train_number", async (req, res) => {
  try {
    const train = await Train.findOne({ train_number: req.params.train_number });
    if (!train) return res.status(404).json({ message: "Train not found" });
    res.json(train);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// GET /api/trains/:train_number/status  -> live status
router.get("/:train_number/status", async (req, res) => {
  try {
    const s = await Status.findOne({ train_number: req.params.train_number });
    if (!s) return res.status(404).json({ message: "Status not found" });
    res.json(s);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

export default router;
