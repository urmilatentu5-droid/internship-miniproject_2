const express = require("express");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

// Venue Data
const venues = [
  {
    id: 1,
    name: "Royal Convention Hall",
    location: "Visakhapatnam",
    capacity: 500,
    price: 50000,
    image: "https://images.unsplash.com/photo-1511578314322-379afb476865"
  },
  {
    id: 2,
    name: "Beachside Resort",
    location: "Bheemili",
    capacity: 300,
    price: 40000,
    image: "https://images.unsplash.com/photo-1517457373958-b7bdd4587205"
  },
  {
    id: 3,
    name: "Grand Wedding Palace",
    location: "Vizag",
    capacity: 1000,
    price: 100000,
    image: "https://images.unsplash.com/photo-1464366400600-7168b8af9bc3"
  },
  {
    id: 4,
    name: "Golden Garden Venue",
    location: "Hyderabad",
    capacity: 700,
    price: 75000,
    image: "https://images.unsplash.com/photo-1519225421980-715cb0215aed"
  },
  {
    id: 5,
    name: "Luxury Banquet Hall",
    location: "Vijayawada",
    capacity: 600,
    price: 65000,
    image: "https://images.unsplash.com/photo-1519741497674-611481863552"
  },
  {
    id: 6,
    name: "Skyline Rooftop Venue",
    location: "Bengaluru",
    capacity: 250,
    price: 45000,
    image: "https://images.unsplash.com/photo-1505236858219-8359eb29e329"
  },
  {
    id: 7,
    name: "Lake View Resort",
    location: "Araku Valley",
    capacity: 400,
    price: 55000,
    image: "https://images.unsplash.com/photo-1506744038136-46273834b3fb"
  },
  {
    id: 8,
    name: "Diamond Convention Center",
    location: "Chennai",
    capacity: 1200,
    price: 150000,
    image: "https://images.unsplash.com/photo-1519167758481-83f550bb49b3"
  },
  {
    id: 9,
    name: "Green Valley Party Lawn",
    location: "Mysuru",
    capacity: 800,
    price: 85000,
    image: "https://images.unsplash.com/photo-1511795409834-ef04bbd61622"
  },
  {
    id: 10,
    name: "Elite Star Hotel Ballroom",
    location: "Mumbai",
    capacity: 900,
    price: 200000,
    image: "https://images.unsplash.com/photo-1496417263034-38ec4f0b665a"
  },
  {
    id: 11,
    name: "Moonlight Party Hall",
    location: "Delhi",
    capacity: 350,
    price: 45000,
    image: "https://images.unsplash.com/photo-1519225421980-715cb0215aed"
  },
  {
    id: 12,
    name: "Palm Tree Resort",
    location: "Goa",
    capacity: 500,
    price: 90000,
    image: "https://images.unsplash.com/photo-1506744038136-46273834b3fb"
  },
  {
    id: 13,
    name: "Crystal Banquet",
    location: "Kolkata",
    capacity: 650,
    price: 70000,
    image: "https://images.unsplash.com/photo-1519741497674-611481863552"
  },
  {
    id: 14,
    name: "Sunrise Garden Venue",
    location: "Pune",
    capacity: 550,
    price: 60000,
    image: "https://images.unsplash.com/photo-1511795409834-ef04bbd61622"
  },
  {
    id: 15,
    name: "Royal Star Convention",
    location: "Coimbatore",
    capacity: 950,
    price: 110000,
    image: "https://images.unsplash.com/photo-1511578314322-379afb476865"
  }
];

// Store bookings temporarily
let bookings = [];

// Get all venues
app.get("/api/venues", (req, res) => {
  res.json(venues);
});

// Book a venue
app.post("/api/book", (req, res) => {
  const booking = req.body;

  bookings.push(booking);

  console.log("New Booking Received:");
  console.log(booking);

  res.json({
    success: true,
    message: `🎉 ${booking.name}, your booking for ${booking.venue} is confirmed!`
  });
});

// View all bookings (optional)
app.get("/api/bookings", (req, res) => {
  res.json(bookings);
});

// Start Server
app.listen(5000, () => {
  console.log("✅ Server running on http://localhost:5000");
});