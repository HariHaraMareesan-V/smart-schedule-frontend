import React, { useState, useEffect } from "react";
import { fetchStudentSchedule } from "../services/api";

export default function StudentDashboard() {
  const [schedule, setSchedule] = useState(null);
  const [message, setMessage] = useState("");

  useEffect(() => {
    const loadSchedule = async () => {
      const res = await fetchStudentSchedule();
      if (res.success) {
        setSchedule(res.data);
      } else {
        setMessage(res.error || "Failed to load schedule");
      }
    };
    loadSchedule();
  }, []);

  return (
    <div className="container mt-4">
      <h2 className="mb-4">Student Dashboard</h2>
      {message && <div className="alert alert-danger">{message}</div>}
      {schedule ? (
        <div className="card shadow-sm p-4">
          <h4>Your Timetable</h4>
          <table className="table table-bordered mt-3">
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
              {schedule.map((slot, index) => (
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
      ) : (
        <div className="text-muted">Loading schedule...</div>
      )}
    </div>
  );
}
