import React, { useState } from 'react';

// Available time slots
const availableTimes = [
  "17:00", "17:30", "18:00", "18:30",
  "19:00", "19:30", "20:00", "20:30",
  "21:00", "21:30"
];

function BookingForm() {
  // Form state
  const [formData, setFormData] = useState({
    date: '',
    time: '',
    guests: 1,
    occasion: '',
    name: '',
    email: '',
  });

  // Error state
  const [errors, setErrors] = useState({});

  // Success state
  const [submitted, setSubmitted] = useState(false);

  // Get today's date in YYYY-MM-DD format (to block past dates)
  const today = new Date().toISOString().split('T')[0];

  // Validate all fields
  const validate = (data) => {
    const newErrors = {};

    if (!data.date) {
      newErrors.date = 'Please select a date.';
    }
    if (!data.time) {
      newErrors.time = 'Please select a time.';
    }
    if (!data.guests || data.guests < 1 || data.guests > 10) {
      newErrors.guests = 'Guests must be between 1 and 10.';
    }
    if (!data.name || data.name.trim().length < 2) {
      newErrors.name = 'Please enter your full name.';
    }
    if (!data.email || !/\S+@\S+\.\S+/.test(data.email)) {
      newErrors.email = 'Please enter a valid email address.';
    }

    return newErrors;
  };

  // Handle input changes
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    // Clear error for this field as user types
    setErrors(prev => ({ ...prev, [name]: '' }));
  };

  // Handle form submission
  const handleSubmit = (e) => {
    e.preventDefault();
    const validationErrors = validate(formData);

    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    // If no errors, show success
    setSubmitted(true);
  };

  // Check if form is valid for submit button
  const isValid = Object.keys(validate(formData)).length === 0;

  if (submitted) {
    return (
      <div className="booking-form" aria-live="polite">
        <div className="success-message" role="alert">
          ✅ Booking confirmed for {formData.name}!<br />
          Date: {formData.date} at {formData.time}<br />
          Guests: {formData.guests}
        </div>
        <br />
        <button
          className="submit-btn"
          onClick={() => { setSubmitted(false); setFormData({ date: '', time: '', guests: 1, occasion: '', name: '', email: '' }); }}
        >
          Make Another Booking
        </button>
      </div>
    );
  }

  return (
    <section className="booking-form" aria-label="Table booking form">
      <h2>Reserve a Table</h2>

      <form onSubmit={handleSubmit} noValidate>

        {/* Name */}
        <div className="form-group">
          <label htmlFor="name">Full Name *</label>
          <input
            type="text"
            id="name"
            name="name"
            value={formData.name}
            onChange={handleChange}
            placeholder="e.g. John Smith"
            aria-required="true"
            aria-describedby="name-error"
          />
          {errors.name && <p id="name-error" className="error" role="alert">{errors.name}</p>}
        </div>

        {/* Email */}
        <div className="form-group">
          <label htmlFor="email">Email Address *</label>
          <input
            type="email"
            id="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            placeholder="e.g. john@email.com"
            aria-required="true"
            aria-describedby="email-error"
          />
          {errors.email && <p id="email-error" className="error" role="alert">{errors.email}</p>}
        </div>

        {/* Date */}
        <div className="form-group">
          <label htmlFor="date">Date *</label>
          <input
            type="date"
            id="date"
            name="date"
            value={formData.date}
            onChange={handleChange}
            min={today}
            aria-required="true"
            aria-describedby="date-error"
          />
          {errors.date && <p id="date-error" className="error" role="alert">{errors.date}</p>}
        </div>

        {/* Time */}
        <div className="form-group">
          <label htmlFor="time">Time *</label>
          <select
            id="time"
            name="time"
            value={formData.time}
            onChange={handleChange}
            aria-required="true"
            aria-describedby="time-error"
          >
            <option value="">-- Select a time --</option>
            {availableTimes.map(t => (
              <option key={t} value={t}>{t}</option>
            ))}
          </select>
          {errors.time && <p id="time-error" className="error" role="alert">{errors.time}</p>}
        </div>

        {/* Guests */}
        <div className="form-group">
          <label htmlFor="guests">Number of Guests *</label>
          <input
            type="number"
            id="guests"
            name="guests"
            value={formData.guests}
            onChange={handleChange}
            min="1"
            max="10"
            aria-required="true"
            aria-describedby="guests-error"
          />
          {errors.guests && <p id="guests-error" className="error" role="alert">{errors.guests}</p>}
        </div>

        {/* Occasion */}
        <div className="form-group">
          <label htmlFor="occasion">Occasion (optional)</label>
          <select
            id="occasion"
            name="occasion"
            value={formData.occasion}
            onChange={handleChange}
          >
            <option value="">-- Select occasion --</option>
            <option value="Birthday">Birthday</option>
            <option value="Anniversary">Anniversary</option>
            <option value="Business Meal">Business Meal</option>
            <option value="Other">Other</option>
          </select>
        </div>

        <button
          type="submit"
          className="submit-btn"
          disabled={!isValid}
          aria-label="Submit booking"
        >
          Reserve Table
        </button>

      </form>
    </section>
  );
}

export default BookingForm;