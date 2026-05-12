import React from 'react';
import BookingForm from './BookingForm';
import './App.css';

function App() {
  return (
    <div className="App">
      <header>
        <h1>🍋 Little Lemon Restaurant</h1>
        <p>Reserve your table today</p>
      </header>
      <main>
        <BookingForm />
      </main>
      <footer>
        <p>© 2024 Little Lemon Restaurant. All rights reserved.</p>
      </footer>
    </div>
  );
}

export default App;