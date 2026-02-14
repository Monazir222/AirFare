import React, { useState } from 'react';
import axios from 'axios';

function FlightPricePredictor() {
  const [formData, setFormData] = useState({
    airline: '',
    source_city: '',
    departure_time: '',
    stops: '',
    arrival_time: '',
    destination_city: '',
    class: '',
    departure_date: '',
  });

  const [prediction, setPrediction] = useState(null);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const response = await axios.post('http://127.0.0.1:5000/predict', formData);
      setPrediction(response.data.prediction);
    } catch (error) {
      console.error('Error fetching prediction:', error);
    }
  };

  const inputStyle = {
    width: '100%',
    padding: '0.5rem',
    borderRadius: '8px',
    border: '1px solid #ccc',
    marginTop: '0.25rem',
    fontSize: '1rem',
  };

  const cardStyle = {
    backgroundColor: '#ffffff',
    padding: '2rem',
    borderRadius: '15px',
    boxShadow: '0 5px 20px rgba(0,0,0,0.1)',
    width: '100%',
    maxWidth: '650px',
  };

  return (
    <div style={{
      minHeight: '100vh',
      background: 'linear-gradient(to right, #e0f7fa, #ffffff)',
      padding: '2rem',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center'
    }}>
      
      <h1 style={{ fontSize: '2rem', color: '#1e3a8a', marginBottom: '2rem' }}>Flight Price Prediction</h1>

      <form onSubmit={handleSubmit} style={cardStyle}>
        {/* Airline */}
        <div style={{ marginBottom: '1rem' }}>
          <label>Airline</label>
          <select name="airline" value={formData.airline} onChange={handleChange} style={inputStyle}>
            <option value="">Select Airline</option>
            <option value="SpiceJet">SpiceJet</option>
            <option value="AirAsia">AirAsia</option>
            <option value="Vistara">Vistara</option>
            <option value="GO_FIRST">GO_FIRST</option>
            <option value="Indigo">Indigo</option>
            <option value="Air_India">Air India</option>
          </select>
        </div>

        {/* Source City */}
        <div style={{ marginBottom: '1rem' }}>
          <label>Source City</label>
          <select name="source_city" value={formData.source_city} onChange={handleChange} style={inputStyle}>
            <option value="">Select Source City</option>
            <option value="Delhi">Delhi</option>
            <option value="Mumbai">Mumbai</option>
            <option value="Bangalore">Bangalore</option>
            <option value="Kolkata">Kolkata</option>
            <option value="Hyderabad">Hyderabad</option>
            <option value="Chennai">Chennai</option>
          </select>
        </div>

        {/* Departure Time */}
        <div style={{ marginBottom: '1rem' }}>
          <label>Departure Time</label>
          <select name="departure_time" value={formData.departure_time} onChange={handleChange} style={inputStyle}>
            <option value="">Select Departure Time</option>
            <option value="Evening">Evening</option>
            <option value="Early_Morning">Early Morning</option>
            <option value="Morning">Morning</option>
            <option value="Afternoon">Afternoon</option>
            <option value="Night">Night</option>
            <option value="Late_Night">Late Night</option>
          </select>
        </div>

        {/* Stops */}
        <div style={{ marginBottom: '1rem' }}>
          <label>Stops</label>
          <select name="stops" value={formData.stops} onChange={handleChange} style={inputStyle}>
            <option value="">Select Stops</option>
            <option value="zero">Zero</option>
            <option value="one">One</option>
            <option value="two_or_more">Two or More</option>
          </select>
        </div>

        {/* Arrival Time */}
        <div style={{ marginBottom: '1rem' }}>
          <label>Arrival Time</label>
          <select name="arrival_time" value={formData.arrival_time} onChange={handleChange} style={inputStyle}>
            <option value="">Select Arrival Time</option>
            <option value="Night">Night</option>
            <option value="Morning">Morning</option>
            <option value="Early_Morning">Early Morning</option>
            <option value="Afternoon">Afternoon</option>
            <option value="Evening">Evening</option>
            <option value="Late_Night">Late Night</option>
          </select>
        </div>

        {/* Destination City */}
        <div style={{ marginBottom: '1rem' }}>
          <label>Destination City</label>
          <select name="destination_city" value={formData.destination_city} onChange={handleChange} style={inputStyle}>
            <option value="">Select Destination City</option>
            <option value="Delhi">Delhi</option>
            <option value="Mumbai">Mumbai</option>
            <option value="Bangalore">Bangalore</option>
            <option value="Kolkata">Kolkata</option>
            <option value="Hyderabad">Hyderabad</option>
            <option value="Chennai">Chennai</option>
          </select>
        </div>

        {/* Class */}
        <div style={{ marginBottom: '1rem' }}>
          <label>Class</label>
          <select name="class" value={formData.class} onChange={handleChange} style={inputStyle}>
            <option value="">Select Class</option>
            <option value="Economy">Economy</option>
            <option value="Business">Business</option>
          </select>
        </div>

        {/* Departure Date */}
        <div style={{ marginBottom: '1rem' }}>
          <label>Departure Date</label>
          <input type="date" name="departure_date" value={formData.departure_date}
                 onChange={handleChange}
                 min={new Date().toISOString().split('T')[0]}
                 style={inputStyle} />
        </div>

        {/* Submit */}
        <button type="submit" style={{
          padding: '0.75rem',
          backgroundColor: '#1e3a8a',
          color: '#fff',
          border: 'none',
          borderRadius: '8px',
          fontSize: '1rem',
          cursor: 'pointer'
        }}>
          Predict
        </button>
      </form>

      {/* Prediction */}
      {prediction !== null && (
        <div style={{
          marginTop: '2rem',
          padding: '1.5rem',
          backgroundColor: '#d1fae5',
          color: '#065f46',
          borderRadius: '12px',
          boxShadow: '0 5px 15px rgba(0,0,0,0.1)',
          width: '100%',
          maxWidth: '650px',
          textAlign: 'center'
        }}>
          <h2 style={{ fontSize: '1.5rem', marginBottom: '0.5rem' }}>Your Flight Price</h2>
          <p style={{ fontSize: '1.25rem' }}>₹{prediction}</p>
        </div>
      )}
    </div>
  );
}

export default FlightPricePredictor;
