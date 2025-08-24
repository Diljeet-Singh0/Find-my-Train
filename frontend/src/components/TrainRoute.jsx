import { useEffect, useState } from "react";
import dayjs from "dayjs";

export default function TrainRoute({ train, status }) {
  const [segmentIndex, setSegmentIndex] = useState(0);
  const [fraction, setFraction] = useState(0);

  useEffect(() => {
    if (!train || !status) return;

    const route = train.route;
    const now = dayjs();
    let startIdx = 0;

    for (let i = 0; i < route.length - 1; i++) {
      const dep = route[i].departure ? dayjs(route[i].departure, "HH:mm") : now;
      const arr = route[i + 1].arrival ? dayjs(route[i + 1].arrival, "HH:mm") : now;
      if (now.isAfter(dep) && now.isBefore(arr)) {
        startIdx = i;
        setSegmentIndex(i);
        setFraction(now.diff(dep, "second") / arr.diff(dep, "second"));
        break;
      }
      if (now.isBefore(dep)) {
        startIdx = i;
        setSegmentIndex(i);
        setFraction(0);
        break;
      }
      startIdx = i;
      setSegmentIndex(i);
      setFraction(1);
    }

    const interval = setInterval(() => {
      const now = dayjs();
      const dep = route[segmentIndex].departure ? dayjs(route[segmentIndex].departure, "HH:mm") : now;
      const arr = route[segmentIndex + 1]?.arrival ? dayjs(route[segmentIndex + 1].arrival, "HH:mm") : now;
      const segDuration = arr.diff(dep, "second") || 1;
      const frac = (now.diff(dep, "second") / segDuration).toFixed(2);
      if (frac >= 1) {
        if (segmentIndex < route.length - 2) {
          setSegmentIndex(segmentIndex + 1);
          setFraction(0);
        } else {
          setFraction(1);
        }
      } else {
        setFraction(frac);
      }
    }, 1000);

    return () => clearInterval(interval);
  }, [train, status, segmentIndex]);

  const totalStations = train.route.length;
  const trainPercent = ((segmentIndex + Number(fraction)) / (totalStations - 1)) * 100;

  const trainColor = status?.status?.toLowerCase().includes("delayed")
    ? status.status.includes("min") || status.status.includes("mins")
      ? "#eab308" // yellow
      : "#ef4444" // red
    : "#22c55e"; // green

  return (
    <div className="p-4 bg-white shadow rounded">
      <div className="relative w-full h-28 flex items-center">
        {/* Full gray line */}
        <div className="absolute top-1/2 left-0 w-full h-1 bg-gray-300 -translate-y-1/2"></div>

        {/* Animated progress line */}
        <div
          className="absolute top-1/2 h-1 -translate-y-1/2"
          style={{
            width: `${trainPercent}%`,
            backgroundColor: trainColor,
            transition: "width 1s linear",
          }}
        ></div>

        {/* Stations */}
        {train.route.map((s, idx) => {
          const stationPercent = (idx / (totalStations - 1)) * 100;
          const isCurrent = idx === segmentIndex;
          const isCompleted = idx < segmentIndex;

          return (
            <div
              key={idx}
              className="absolute top-1/2 flex flex-col items-center group"
              style={{ left: `${stationPercent}%` }}
            >
              <div
                className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold text-white
                  ${isCurrent ? "animate-pulse" : isCompleted ? "bg-green-500" : "bg-gray-400"}`}
                style={{ backgroundColor: isCurrent ? trainColor : isCompleted ? "#22c55e" : "#9ca3af" }}
              >
                {s.station_code}
              </div>

              {/* Tooltip */}
              <div className="absolute bottom-10 hidden group-hover:block bg-gray-800 text-white text-xs rounded px-2 py-1 whitespace-nowrap z-10">
                {s.station_name}
                {s.arrival && <span className="block text-gray-300 text-[10px]">ETA: {s.arrival}</span>}
                {s.departure && <span className="block text-gray-300 text-[10px]">Dep: {s.departure}</span>}
                {status && <span className="block text-yellow-300 text-[10px]">{status.status}</span>}
              </div>

              <span className="mt-1 text-xs text-gray-700">{s.station_name}</span>
            </div>
          );
        })}

        {/* Train icon */}
        <div
          className="absolute top-1/2 w-8 h-8 transform -translate-y-1/2"
          style={{ left: `${trainPercent}%`, transition: "left 1s linear" }}
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill={trainColor}
            viewBox="0 0 24 24"
            strokeWidth="2"
            stroke="currentColor"
            className="w-8 h-8"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M3 13l2-2m0 0l7-7 7 7m-9 0v8m0 0h4m-4 0H7m10 0h-4m4 0v-8m0 0l2 2"
            />
          </svg>
        </div>
      </div>
    </div>
  );
}
