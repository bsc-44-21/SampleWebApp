import React from "react";

export default function LocationButton({ onClick }) {
  return (
    <button
      onClick={onClick}
      style={{
        background: "#007bff",
        color: "white",
        padding: "10px 20px",
        border: "none",
        borderRadius: "6px",
        cursor: "pointer",
        fontSize: "16px",
        marginBottom: "20px",
      }}
    >
      Find Hospitals Near Me
    </button>
  );
}
