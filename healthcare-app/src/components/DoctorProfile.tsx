import { useContext, useEffect, useState } from "react";
import { AppContext } from "../context/AppContext";
import AppointmentForm from "./AppointmentForm";
import "./DoctorProfile.css";

interface Doctor {
  id: number;
  name: string;
  specialization: string;
  image: string;
  available: boolean;
}

const DoctorProfile = () => {
  const context = useContext(AppContext);
  const [doctor, setDoctor] = useState<Doctor | null>(null);

  useEffect(() => {
    if (context?.selectedDoctorId) {
      fetch("/doctors.json")
        .then((res) => res.json())
        .then((data: Doctor[]) =>
          setDoctor(data.find((d) => d.id === context.selectedDoctorId) || null)
        );
    }
  }, [context?.selectedDoctorId]);

  if (!doctor) return <p>Loading...</p>;

  return (
    <div className="doctor-profile">
      <img src={doctor.image} alt={doctor.name} />
      <h2 className="doctor-name">{doctor.name}</h2>
      <p className="doctor-specialization">{doctor.specialization}</p>
      <p className={`doctor-status ${doctor.available ? "available" : "unavailable"}`}>
        Status: {doctor.available ? "Available" : "Not Available"}
      </p>
      <AppointmentForm />
    </div>
  );
};

export default DoctorProfile;
