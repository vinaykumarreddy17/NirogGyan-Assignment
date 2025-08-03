import { useNavigate } from "react-router-dom";
import { useContext } from "react";
import { AppContext } from "../context/AppContext";
import "./DoctorCard.css";

interface Doctor {
  id: number;
  name: string;
  specialization: string;
  image: string;
  available: boolean;
}

const DoctorCard = ({ doctor }: { doctor: Doctor }) => {
  const navigate = useNavigate();
  const context = useContext(AppContext);
  if (!context) return null;

  const { setSelectedDoctorId } = context;

  return (
    <div
      className="doctor-card"
      onClick={() => {
        setSelectedDoctorId(doctor.id);
        navigate("/profile");
      }}
    >
      <img src={doctor.image} alt={doctor.name} />
      <h3 className="doctor-name">{doctor.name}</h3>
      <p className="doctor-specialization">{doctor.specialization}</p>
      <p className={`doctor-status ${doctor.available ? "available" : "unavailable"}`}>
        {doctor.available ? "Available" : "Not Available"}
      </p>
    </div>
  );
};

export default DoctorCard;