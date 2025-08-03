import { useState, useContext } from "react";
import { AppContext } from "../context/AppContext";
import "./AppointmentForm.css";

const AppointmentForm = () => {
  const context = useContext(AppContext);
  const [form, setForm] = useState({ patientName: "", email: "", date: "" });

  if (!context || context.selectedDoctorId === null) return null;

  const { selectedDoctorId, bookAppointment } = context;

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    bookAppointment({ ...form, doctorId: selectedDoctorId });
    alert("Appointment booked!");
    setForm({ patientName: "", email: "", date: "" });
  };

  return (
    <form onSubmit={handleSubmit} className="appointment-form">
      <input
        type="text"
        name="patientName"
        placeholder="Patient Name"
        value={form.patientName}
        onChange={handleChange}
        required
      />
      <input
        type="email"
        name="email"
        placeholder="Email"
        value={form.email}
        onChange={handleChange}
        required
      />
      <input
        type="datetime-local"
        name="date"
        value={form.date}
        onChange={handleChange}
        required
      />
      <button type="submit">
        Book Appointment
      </button>
    </form>
  );
};

export default AppointmentForm;