import { useEffect, useState } from "react";
import api from "../services/api.js";

export default function Rooms() {
  const [rooms, setRooms] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.get("/api/rooms")
      .then((res) => setRooms(res.data))
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);

  return (
    <div className="max-w-6xl mx-auto px-4 py-10">
      <h2 className="text-3xl font-bold mb-6 text-center">Our Rooms</h2>
      {loading ? (
        <p className="text-center text-gray-500">Loading rooms...</p>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {rooms.map((r) => (
            <div
              key={r._id}
              className="bg-white rounded-2xl shadow overflow-hidden flex flex-col"
            >
              <img
                src={r.image}
                alt={r.name}
                className="h-48 w-full object-cover"
              />
              <div className="p-4 flex-1 flex flex-col">
                <h3 className="text-xl font-bold mb-1">{r.name}</h3>
                <p className="text-gray-600 text-sm flex-1">{r.description}</p>
                <p className="mt-3 font-semibold text-blue-600">
                  ₹{r.price} / night
                </p>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
