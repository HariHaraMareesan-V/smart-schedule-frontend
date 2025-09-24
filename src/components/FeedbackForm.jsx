import React, { useState } from "react";

export default function FeedbackForm({ timetableId }) {
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState("");

  const handleSubmit = async e => {
    e.preventDefault();
    const token = localStorage.getItem("token");

    const res = await fetch("http://localhost:5000/api/feedback/submit", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`
      },
      body: JSON.stringify({ timetable_id: timetableId, rating, comment })
    });

    const data = await res.json();
    alert(data.message);
  };

  return (
    <form onSubmit={handleSubmit}>
      <label>Rating (1–5):</label>
      <input type="number" min="1" max="5" value={rating} onChange={e => setRating(e.target.value)} />
      <textarea placeholder="Comment" value={comment} onChange={e => setComment(e.target.value)} />
      <button type="submit">Submit Feedback</button>
    </form>
  );
}
