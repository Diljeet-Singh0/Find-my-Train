// src/components/TrainCard.jsx
export default function TrainCard({ train, onSelect }) {
  return (
    <div
      className="bg-white shadow-md rounded-lg p-4 mb-4 hover:shadow-xl cursor-pointer transition-shadow"
      onClick={() => onSelect(train)}
    >
      <div className="flex justify-between items-center">
        <h2 className="text-lg font-bold text-blue-600">{train.name}</h2>
        <span className="text-sm text-gray-500">#{train.train_number}</span>
      </div>
      <div className="mt-2 flex justify-between text-gray-700 text-sm">
        <span>From: {train.route[0].station_code}</span>
        <span>To: {train.route[train.route.length - 1].station_code}</span>
      </div>
      <div className="mt-1 text-gray-500 text-xs">
        Stops: {train.route.length} | Departure: {train.route[0].departure} | Arrival: {train.route[train.route.length - 1].arrival}
      </div>
    </div>
  );
}
