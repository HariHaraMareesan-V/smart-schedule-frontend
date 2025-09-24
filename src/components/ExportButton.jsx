import React from "react";

export default function ExportButton() {
  const handleDownload = () => {
    window.open("http://localhost:5000/api/export/timetable/csv", "_blank");
  };

  return <button onClick={handleDownload}>Download Timetable (CSV)</button>;
}
