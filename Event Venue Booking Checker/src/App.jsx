import React, { useState, useEffect } from "react";
import "./App.css";

function App() {
  const [venues, setVenues] = useState([]);
  const [selectedVenue, setSelectedVenue] = useState(null);

  const [form, setForm] = useState({
    name: "",
    email: "",
    date: "",
    guests: ""
  });

  useEffect(() => {
    fetch("http://localhost:5000/api/venues")
      .then((res) => res.json())
      .then((data) => setVenues(data));
  }, []);


  const handleBook = async (e) => {
    e.preventDefault();

    const response = await fetch(
      "http://localhost:5000/api/book",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },

        body: JSON.stringify({
          venue: selectedVenue.name,
          ...form
        })
      }
    );

    const data = await response.json();

    alert(data.message);

    setForm({
      name: "",
      email: "",
      date: "",
      guests: ""
    });

    setSelectedVenue(null);
  };


  return (
    <div className="container">

      <div className="overlay">

        <h1>🎉 Event Venue Booking Checker</h1>

        <p className="subtitle">
          Choose Your Dream Venue For Your Special Event
        </p>


        <div className="venue-grid">

          {venues.map((venue) => (

            <div
              key={venue.id}
              className="venue-card"
              onClick={() =>
                setSelectedVenue(venue)
              }
            >

              <img
                src={venue.image}
                alt={venue.name}
              />

              <h3>{venue.name}</h3>

              <p>{venue.location}</p>

              <button>
                View Details
              </button>

            </div>

          ))}

        </div>


        {selectedVenue && (

          <div className="popup">

            <div className="popup-content">

              <span
                className="close"
                onClick={() =>
                  setSelectedVenue(null)
                }
              >
                ×
              </span>


              <img
                className="popup-img"
                src={selectedVenue.image}
                alt={selectedVenue.name}
              />

              <h2>
                {selectedVenue.name}
              </h2>

              <p>
                📍 {selectedVenue.location}
              </p>

              <p>
                👥 Capacity:
                {selectedVenue.capacity}
              </p>

              <p>
                💰 Price:
                ₹{selectedVenue.price}
              </p>


              <form onSubmit={handleBook}>

                <input
                  type="text"
                  placeholder="Your Name"
                  required
                  value={form.name}
                  onChange={(e) =>
                    setForm({
                      ...form,
                      name: e.target.value
                    })
                  }
                />


                <input
                  type="email"
                  placeholder="Your Email"
                  required
                  value={form.email}
                  onChange={(e) =>
                    setForm({
                      ...form,
                      email: e.target.value
                    })
                  }
                />


                <input
                  type="date"
                  required
                  value={form.date}
                  onChange={(e) =>
                    setForm({
                      ...form,
                      date: e.target.value
                    })
                  }
                />


                <input
                  type="number"
                  placeholder="Number of Guests"
                  required
                  value={form.guests}
                  onChange={(e) =>
                    setForm({
                      ...form,
                      guests: e.target.value
                    })
                  }
                />


                <button
                  className="book-btn"
                  type="submit"
                >
                  Confirm Booking
                </button>

              </form>

            </div>

          </div>

        )}

      </div>

    </div>
  );
}

export default App;
