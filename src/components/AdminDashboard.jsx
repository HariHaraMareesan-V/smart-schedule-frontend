import React, { useState } from "react";
import { generateTimetable } from "../services/api";

export default function AdminDashboard() {
  const [message, setMessage] = useState("");
  const [timetable, setTimetable] = useState(null);

  const handleGenerate = async () => {
    const res = await generateTimetable();
    if (res.success) {
      setTimetable(res.data);
      setMessage("✅ Timetable generated successfully!");
    } else {
      setMessage(res.error || "❌ Failed to generate timetable");
    }
  };

  const handleExport = () => {
    window.open("http://localhost:5000/api/schedule/export", "_blank");
  };

  return (
    <div className="container mt-4">
      <h2 className="mb-4">Admin Dashboard</h2>
      <div className="card shadow-sm p-4">
        <h4>Timetable Generator</h4>
        <div className="mt-3">
          <button className="btn btn-primary" onClick={handleGenerate}>
            Generate Now
          </button>
          <button className="btn btn-outline-success ms-3" onClick={handleExport}>
            Export as CSV
          </button>
        </div>
        {message && <div className="alert alert-info mt-3">{message}</div>}
        {timetable && (
          <div className="mt-4">
            <h5>Generated Timetable:</h5>
            <table className="table table-bordered">
              <thead className="table-dark">
                <tr>
                  <th>Day</th>
                  <th>Time</th>
                  <th>Subject</th>
                  <th>Faculty</th>
                  <th>Room</th>
                </tr>
              </thead>
              <tbody>
                {timetable.map((slot, index) => (
                  <tr key={index}>
                    <td>{slot.day}</td>
                    <td>{slot.time}</td>
                    <td>{slot.subject}</td>
                    <td>{slot.faculty}</td>
                    <td>{slot.room}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
