import { useEffect, useState } from "react";
import DoctorCard from "../components/DoctorCard";
import "./Home.css";

interface Doctor {
  id: number;
  name: string;
  specialization: string;
  image: string;
  available: boolean;
}

const Home = () => {
  const [doctors, setDoctors] = useState<Doctor[]>([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    fetch("/doctors.json")
      .then((res) => {
        if (!res.ok) throw new Error("Failed to load doctors");
        return res.json();
      })
      .then((data) => {
        console.log("Loaded doctors:", data);
        setDoctors(data);
        setLoading(false);
      })
      .catch((err) => {
        setError(err.message);
        setLoading(false);
      });
  }, []);

  const filtered = doctors.filter((doc) => {
    if (!doc.name || !doc.specialization) return false;
    const query = search.trim().toLowerCase();
    return (
      doc.name.toLowerCase().includes(query) ||
      doc.specialization.toLowerCase().includes(query)
    );
  });

  return (
    <div className="home-container">
      <input
        className="home-search-input"
        placeholder="Search doctors by name or specialization..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />
      {loading && <p>Loading doctors...</p>}
      {error && <p style={{ color: "red" }}>{error}</p>}
      <div className="home-grid">
        {!loading && filtered.length === 0 && (
          <p>No doctors found matching your search.</p>
        )}
        {filtered.map((doc) => (
          <DoctorCard key={doc.id} doctor={doc} />
        ))}
      </div>
    </div>
  );
};

export default Home;