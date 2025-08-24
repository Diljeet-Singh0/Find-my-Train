import { useEffect, useState } from "react";

export default function TrainRoute({ train }) {
  const [progress, setProgress] = useState(0); // 0% to 100%

  useEffect(() => {
    if (!train) return;

    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          return 100;
        }
        return prev + 1; // increase progress
      });
    }, 100); // adjust speed of train here

    return () => clearInterval(interval);
  }, [train]);

  return (
    <div className="p-4">
      <div className="relative w-full h-12 bg-gray-200 rounded-full">
        <div
          className="absolute top-0 left-0 h-12 w-12 bg-blue-500 rounded-full flex items-center justify-center text-white"
          style={{ transform: `translateX(${progress}%)` }}
        >
          🚆
        </div>
        <div className="absolute top-14 w-full flex justify-between text-xs text-gray-700">
          {train.route.map((s, idx) => (
            <span key={idx}>{s.station_code}</span>
          ))}
        </div>
      </div>
    </div>
  );
}
