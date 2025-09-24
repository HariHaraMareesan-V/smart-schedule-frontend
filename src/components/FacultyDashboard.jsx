import React, { useState } from "react";
import { submitFeedback } from "../services/api";

export default function FacultyDashboard() {
  const [feedback, setFeedback] = useState("");
  const [message, setMessage] = useState("");

  const handleSubmit = async e => {
    e.preventDefault();
    const res = await submitFeedback({ feedback });
    setMessage(res.message || res.error);
    setFeedback("");
  };

  return (
    <div className="container mt-4">
      <h2 className="mb-4">Faculty Dashboard</h2>
      <div className="card shadow-sm p-4">
        <h4>Submit Feedback</h4>
        <form onSubmit={handleSubmit}>
          <div className="mb-3">
            <textarea
              className="form-control"
              rows="4"
              placeholder="Enter your feedback here..."
              value={feedback}
              onChange={e => setFeedback(e.target.value)}
              required
            />
          </div>
          <button type="submit" className="btn btn-warning">
            Submit Feedback
          </button>
        </form>
        {message && <div className="alert alert-info mt-3">{message}</div>}
      </div>
    </div>
  );
}
