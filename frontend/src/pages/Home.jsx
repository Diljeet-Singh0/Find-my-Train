import { useState, useEffect } from "react";
import Navbar from "../components/Navbar";
import SearchTrain from "../components/SearchTrain";
import TrainCard from "../components/TrainCard";
import TrainRoute from "../components/TrainRoute";
import TrainStatus from "../components/TrainStatus";

export default function Home() {
  const [ongoingTrains, setOngoingTrains] = useState([]);
  const [searchResults, setSearchResults] = useState([]);

  useEffect(() => {
    const fetchOngoingTrains = async () => {
      try {
        const res = await fetch("http://localhost:5000/api/trains");
        const trains = await res.json();

        // Fetch status for each train
        const statusPromises = trains.map(async (t) => {
          const resStatus = await fetch(`http://localhost:5000/api/trains/${t.train_number}/status`);
          const status = await resStatus.json();
          return { ...t, status };
        });

        const trainsWithStatus = await Promise.all(statusPromises);

        // Flexible filter: include all active trains
        setOngoingTrains(
          trainsWithStatus.filter(
            (t) =>
              t.status &&
              ["on time", "running", "delayed"].some((s) =>
                t.status.status.toLowerCase().includes(s)
              )
          )
        );
      } catch (err) {
        console.error(err);
      }
    };

    fetchOngoingTrains();
    const interval = setInterval(fetchOngoingTrains, 60000); // refresh every 1 min
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="min-h-screen bg-gray-100">
      <Navbar />

      {/* Search Section */}
      <div className="p-4">
        <SearchTrain setSearchResults={setSearchResults} />
      </div>

      {/* Search Results */}
      {searchResults.length > 0 && (
        <div className="p-4">
          <h2 className="text-xl font-bold mb-4">Search Results</h2>
          {searchResults.map((train) => (
            <TrainCard key={train.train_number} train={train} />
          ))}
        </div>
      )}

      {/* Ongoing Trains */}
      <div className="p-4">
        <h2 className="text-xl font-bold mb-4">Ongoing Trains</h2>
        {ongoingTrains.length === 0 ? (
          <p>No trains currently running</p>
        ) : (
          ongoingTrains.map((train) => (
            <div key={train.train_number} className="mb-6">
              <h3 className="font-semibold">
                {train.train_number} - {train.name}
              </h3>
              <p className="text-sm text-gray-600">
                {train.status.current_station} → {train.status.next_station} | ETA: {train.status.eta_next_station}
              </p>

              {/* Mini TrainRoute */}
              <TrainRoute train={train} status={train.status} />

              {/* Optional full train status */}
              <TrainStatus status={train.status} />
            </div>
          ))
        )}
      </div>
    </div>
  );
}
