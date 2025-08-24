import { useEffect, useState } from "react";
import { fetchTrainStatus } from "../services/api";

export default function TrainStatus({ trainNumber }) {
  const [status, setStatus] = useState(null);

  useEffect(() => {
    if (!trainNumber) return;

    const getStatus = async () => {
      try {
        const res = await fetchTrainStatus(trainNumber);
        setStatus(res.data);
      } catch (err) {
        console.error(err);
      }
    };

    getStatus();
    const interval = setInterval(getStatus, 60000); // refresh every 1 min

    return () => clearInterval(interval);
  }, [trainNumber]);

  if (!status) return <p>Loading status...</p>;

  return (
    <div className="mt-4 p-4 bg-gray-100 rounded shadow">
      <h3 className="font-semibold mb-2">Live Status</h3>
      <p>
        Current Station: <strong>{status.current_station}</strong>
      </p>
      <p>
        Next Station: <strong>{status.next_station}</strong>
      </p>
      <p>
        Status: <strong>{status.status}</strong>
      </p>
      <p>
        ETA Next Station: <strong>{status.eta_next_station}</strong>
      </p>
    </div>
  );
}
