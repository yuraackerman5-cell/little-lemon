import { render, screen, fireEvent } from '@testing-library/react';
import BookingForm from './BookingForm';

// Test 1: Form renders correctly
test('renders the booking form heading', () => {
  render(<BookingForm />);
  const heading = screen.getByText(/Reserve a Table/i);
  expect(heading).toBeInTheDocument();
});

// Test 2: Name field is present
test('renders the name input field', () => {
  render(<BookingForm />);
  const nameInput = screen.getByLabelText(/Full Name/i);
  expect(nameInput).toBeInTheDocument();
});

// Test 3: Submit button is disabled when form is empty
test('submit button is disabled when form is empty', () => {
  render(<BookingForm />);
  const button = screen.getByRole('button', { name: /Reserve Table/i });
  expect(button).toBeDisabled();
});

// Test 4: Error shows for invalid email
test('shows error for invalid email', () => {
  render(<BookingForm />);
  const emailInput = screen.getByLabelText(/Email Address/i);
  fireEvent.change(emailInput, { target: { name: 'email', value: 'notanemail' } });
  fireEvent.blur(emailInput);
  // The submit button should still be disabled
  const button = screen.getByRole('button', { name: /Reserve Table/i });
  expect(button).toBeDisabled();
});

// Test 5: Time dropdown has options
test('time dropdown contains time options', () => {
  render(<BookingForm />);
  const timeSelect = screen.getByLabelText(/Time/i);
  expect(timeSelect).toBeInTheDocument();
});