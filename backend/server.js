const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const dotenv = require("dotenv");

dotenv.config();

const Room = require("./models/Room");
const Booking = require("./models/Booking");

const app = express();

app.use(cors());
app.use(express.json());

const PORT = process.env.PORT || 5000;
const MONGO_URI = process.env.MONGO_URI || "mongodb://127.0.0.1:27017/raynott-hotels";

mongoose.connect(MONGO_URI)
  .then(() => console.log("✅ MongoDB connected"))
  .catch((err) => console.error("Mongo connection error:", err.message));

// Seed sample rooms if none exist
async function seedRooms() {
  const count = await Room.countDocuments();
  if (count === 0) {
    await Room.insertMany([
      {
        name: "Deluxe Suite",
        description: "A luxury suite with ocean view and king-size bed.",
        price: 12000,
        image: "https://images.unsplash.com/photo-1502672023488-70e25813eb80"
      },
      {
        name: "Executive Room",
        description: "Perfect for business travelers with workspace and fast Wi-Fi.",
        price: 8500,
        image: "https://images.unsplash.com/photo-1501117716987-c8e1ecb210c7"
      },
      {
        name: "Luxury Villa",
        description: "Private villa with pool, garden and 24/7 butler service.",
        price: 20000,
        image: "https://images.unsplash.com/photo-1542314831-068cd1dbfeeb"
      }
    ]);
    console.log("🌱 Seeded sample rooms");
  }
}
seedRooms();

// Routes
app.get("/", (req, res) => {
  res.send({ status: "Raynott Hotels API running" });
});

app.get("/api/rooms", async (req, res) => {
  try {
    const rooms = await Room.find();
    res.json(rooms);
  } catch (err) {
    res.status(500).json({ message: "Error fetching rooms" });
  }
});

app.post("/api/booking", async (req, res) => {
  try {
    const booking = new Booking(req.body);
    await booking.save();
    res.json({ message: "Booking Successful" });
  } catch (err) {
    res.status(400).json({ message: "Booking failed" });
  }
});

app.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
});
