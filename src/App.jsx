import React, { useState } from "react";
import LocationButton from "./components/LocationButton";
import HospitalList from "./components/HospitalList";

export default function App() {
  const [hospitals, setHospitals] = useState([]);
  const [loading, setLoading] = useState(false);
  const [userLocation, setUserLocation] = useState({ lat: null, lng: null });

  const fetchHospitals = async () => {
    setLoading(true);

    navigator.geolocation.getCurrentPosition(
      async (pos) => {
        const lat = pos.coords.latitude;
        const lng = pos.coords.longitude;

        console.log("User coordinates:", lat, lng);
        setUserLocation({ lat, lng });

        try {
          const res = await fetch(
            `http://localhost:5000/api/nearby-hospitals?lat=${lat}&lng=${lng}`
          );
          const data = await res.json();
          setHospitals(data);
        } catch (error) {
          console.error("Error fetching hospitals:", error);
          alert("Failed to fetch hospitals. Try again later.");
        }

        setLoading(false);
      },
      (err) => {
        console.error("Geolocation error:", err);
        setLoading(false);
        alert("Unable to get your location. Please allow location access.");
      }
    );
  };

  return (
    <div style={styles.page}>
      {/* NAVBAR */}
      <nav style={styles.navbar}>
        <div style={styles.logo}>🏥 HOSPITAL-FINDER</div>
        <div style={styles.navLinks}>
          <a href="#home" style={styles.navLink}>Home</a>
          <a href="#nearby" style={styles.navLink}>Nearby</a>
          <a href="#features" style={styles.navLink}>Features</a>
        </div>
      </nav>

      {/* HERO */}
      <section id="home" style={styles.hero}>
        <h1 style={styles.heroTitle}>Find the Nearest Hospital in Seconds</h1>
        <p style={styles.heroText}>
          Instantly locate the closest medical facilities, emergency rooms, and health centers near you.
        </p>
        <div style={{ marginTop: "20px" }}>
          <LocationButton onClick={fetchHospitals} />
        </div>
        {loading && <p style={{ color: "white" }}>Searching...</p>}
      </section>

      {/* HOSPITAL RESULTS */}
      <section id="nearby" style={styles.results}>
        <h2 style={styles.sectionTitle}>Nearby Hospitals</h2>
        <HospitalList hospitals={hospitals} userLocation={userLocation} />
      </section>

      {/* FEATURES */}
      <section id="features" style={styles.featuresSection}>
        <h2 style={styles.featuresTitle}>Features</h2>
        <p style={styles.featuresSubtitle}>
          Smart tools to help you find hospitals quickly and confidently.
        </p>
        <div style={styles.featuresGrid}>
          <div style={styles.featureBox}>
            <div style={styles.iconGreen}>📍</div>
            <h3 style={styles.featureTitle}>GPS Auto-Location</h3>
            <p>Instantly detect your location and find hospitals around you.</p>
          </div>
          <div style={styles.featureBox}>
            <div style={styles.iconBlue}>🧭</div>
            <h3 style={styles.featureTitle}>Directions</h3>
            <p>Real-time distance and navigation powered by PostGIS.</p>
          </div>
          <div style={styles.featureBox}>
            <div style={styles.iconYellow}>🕒</div>
            <h3 style={styles.featureTitle}>24/7 Availability</h3>
            <p>Use this service any time you need medical help.</p>
          </div>
          <div style={styles.featureBox}>
            <div style={styles.iconPink}>💗</div>
            <h3 style={styles.featureTitle}>Specialists</h3>
            <p>Find hospitals with specialized departments.</p>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer style={styles.footer}>
        © 2025 Hospital Finder — All Rights Reserved
      </footer>
    </div>
  );
}

/* ------------------------ STYLES -------------------------- */
const styles = {
  page: { fontFamily: "Segoe UI, Arial, sans-serif", background: "#f4f7f8" },
  navbar: {
    display: "flex", justifyContent: "space-between", alignItems: "center",
    padding: "15px 40px", background: "#ffffff", boxShadow: "0 2px 4px rgba(0,0,0,0.05)",
    position: "sticky", top: 0, zIndex: 100,
  },
  logo: { fontSize: "22px", fontWeight: "bold", color: "#00897b" },
  navLinks: { display: "flex", gap: "25px" },
  navLink: { fontSize: "16px", color: "#444", textDecoration: "none" },
  hero: { background: "linear-gradient(to right, #00897b, #00695c)", color: "white",
          textAlign: "center", padding: "100px 20px" },
  heroTitle: { fontSize: "45px", fontWeight: "bold", marginBottom: "15px" },
  heroText: { fontSize: "18px", opacity: 0.9, maxWidth: "700px", margin: "0 auto" },
  results: { maxWidth: "900px", margin: "60px auto", background: "white",
             padding: "30px", borderRadius: "12px", boxShadow: "0 2px 10px rgba(0,0,0,0.06)" },
  sectionTitle: { fontSize: "28px", color: "#00695c", marginBottom: "20px" },
  featuresSection: { padding: "60px 20px", textAlign: "center" },
  featuresTitle: { fontSize: "35px", color: "#00897b" },
  featuresSubtitle: { color: "#555", maxWidth: "600px", margin: "10px auto 40px" },
  featuresGrid: { display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
                  gap: "25px", maxWidth: "1100px", margin: "0 auto" },
  featureBox: { background: "white", padding: "25px", borderRadius: "12px",
                boxShadow: "0 2px 6px rgba(0,0,0,0.06)", textAlign: "center" },
  featureTitle: { marginTop: "15px", fontSize: "20px", color: "#333" },
  iconGreen: { fontSize: "45px", color: "#2ecc71" },
  iconBlue: { fontSize: "45px", color: "#3498db" },
  iconYellow: { fontSize: "45px", color: "#f1c40f" },
  iconPink: { fontSize: "45px", color: "#e056fd" },
  footer: { marginTop: "60px", padding: "20px", textAlign: "center", background: "#eee", color: "#555" },
};
