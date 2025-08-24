import { useState } from "react";
import SearchTrain from "../components/SearchTrain";
import TrainRoute from "../components/TrainRoute";
import TrainStatus from "../components/TrainStatus";

export default function Home() {
  const [trains, setTrains] = useState([]);
  const [selectedTrain, setSelectedTrain] = useState(null);

  return (
    <div className="p-4 max-w-4xl mx-auto">
      <h1 className="text-2xl font-bold mb-4">Where Is My Train 🚆</h1>

      <SearchTrain onResults={(data) => setTrains(data)} />

      {trains.length > 0 && (
        <div className="mt-4">
          <h2 className="text-xl font-semibold mb-2">Select a Train:</h2>
          <ul>
            {trains.map((t) => (
              <li
                key={t._id}
                className="p-2 border mb-2 cursor-pointer hover:bg-blue-100 rounded"
                onClick={() => setSelectedTrain(t)}
              >
                {t.train_number} - {t.name}
              </li>
            ))}
          </ul>
        </div>
      )}

      {selectedTrain && (
        <div className="mt-6">
          <h2 className="text-xl font-semibold mb-2">Train Route</h2>
          <TrainRoute train={selectedTrain} />

          <TrainStatus trainNumber={selectedTrain.train_number} />
        </div>
      )}
    </div>
  );
}
