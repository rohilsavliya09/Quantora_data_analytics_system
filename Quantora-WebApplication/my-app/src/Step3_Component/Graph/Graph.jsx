import React, { useState, useEffect } from "react";

function Graph({ targetColumns = [], visualizations = [], fileId }) {
  const [status, setStatus] = useState("Sending data to Flask...");

  useEffect(() => {
    if (!fileId) {
      setStatus("No fileId provided, not sending request.");
      return;
    }

    const sendData = async () => {
      try {
        const payload = {
          fileId,
          targetColumns,
          visualizations,
        };

        const res = await fetch(`http://localhost:5000/receive-data-graph/${fileId}`, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(payload),
        });

        if (!res.ok) throw new Error(`Server error: ${res.status}`);

        const data = await res.json();
        console.log("Response from Flask:", data);
        setStatus("Data successfully sent to Flask.");
      } catch (err) {
        console.error("Error sending data to Flask:", err);
        setStatus("Error sending data.");
      }
    };

    sendData();
  }, [fileId, JSON.stringify(targetColumns), JSON.stringify(visualizations)]);

  return <h3>{status}</h3>;
}

export default Graph;
