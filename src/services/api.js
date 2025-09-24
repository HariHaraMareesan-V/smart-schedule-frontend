const BASE_URL = process.env.REACT_APP_API_URL || "https://smart-schedule-backend.onrender.com/api";

export async function registerUser(data) {
  const res = await fetch(`${BASE_URL}/auth/register`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data)
  });
  return res.json();
}

export async function loginUser(data) {
  const res = await fetch(`${BASE_URL}/auth/login`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data)
  });
  return res.json();
}

export async function generateTimetable() {
  const res = await fetch(`${BASE_URL}/schedule/generate`);
  return res.json();
}


export async function submitFeedback(data) {
  const res = await fetch(`${BASE_URL}/feedback/submit`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data)
  });
  return res.json();
}

export async function fetchStudentSchedule() {
  const res = await fetch(`${BASE_URL}/schedule/student`);
  return res.json();
}

export async function generateTimetable() {
  const res = await fetch("http://localhost:5000/api/schedule/generate");
  return res.json();
}

