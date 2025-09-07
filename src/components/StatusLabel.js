import React from "react";

export default function StatusLabel({ status }) {
  const colorMap = {
    booked: "orange",
    confirmed: "blue",
    completed: "green",
    cancelled: "red",
  };

  const textMap = {
    booked: "Booked",
    confirmed: "Confirmed",
    completed: "Completed",
    cancelled: "Cancelled",
  };

  const displayColor = colorMap[status] || "gray";
  const displayText = textMap[status] || (status ? status : "Unknown");

  return (
    <span
      style={{
        color: displayColor,
        fontWeight: "bold",
        textTransform: "uppercase",
      }}
    >
      {displayText}
    </span>
  );
}
