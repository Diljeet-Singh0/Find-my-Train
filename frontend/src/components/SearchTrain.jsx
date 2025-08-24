// src/components/SearchTrain.jsx
import { useState } from "react";
import { searchTrains, fetchAllStations } from "../services/api";

export default function SearchTrain({ onResults }) {
  const [from, setFrom] = useState("");
  const [to, setTo] = useState("");
  const [stations, setStations] = useState([]);

  // Load stations once for autocomplete
  const loadStations = async () => {
    if (stations.length === 0) {
      try {
        const res = await fetchAllStations();
        setStations(res.data);
      } catch (err) {
        console.error("Failed to fetch stations:", err);
      }
    }
  };

  const handleSearch = async (e) => {
    e.preventDefault(); // Prevent page reload
    if (!from || !to) return alert("Please enter both stations");

    try {
      const res = await searchTrains(from.toUpperCase(), to.toUpperCase());
      onResults(res.data); // Pass results to parent
    } catch (err) {
      console.error("Error fetching trains:", err);
      alert("Failed to fetch trains. Check backend.");
    }
  };

  return (
    <div className="p-4 bg-white shadow rounded">
      <form onSubmit={handleSearch} className="flex gap-2">
        <input
          type="text"
          placeholder="From station"
          value={from}
          onFocus={loadStations}
          onChange={(e) => setFrom(e.target.value.toUpperCase())}
          className="border p-2 rounded flex-1"
          list="stations-list"
        />
        <input
          type="text"
          placeholder="To station"
          value={to}
          onFocus={loadStations}
          onChange={(e) => setTo(e.target.value.toUpperCase())}
          className="border p-2 rounded flex-1"
          list="stations-list"
        />
        <button
          type="submit"
          className="bg-blue-500 text-white p-2 rounded hover:bg-blue-600"
        >
          Search
        </button>

        <datalist id="stations-list">
          {stations.map((s) => (
            <option key={s._id} value={s.station_code}>
              {s.station_name}
            </option>
          ))}
        </datalist>
      </form>
    </div>
  );
}
