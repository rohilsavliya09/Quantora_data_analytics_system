import { useEffect, useState } from "react";

function Lin_Models({ targetColumn = '', modelItems = {}, fileId, setLineardata }) {
  const [Lindata, setLindata] = useState(null);

  useEffect(() => {
    if (!fileId || !targetColumn) return;

    const payload = {
      fileId,
      targetColumn, // Changed from targetColumns to targetColumn
      modelItems
    };

    fetch(`http://localhost:5000/receive-Lin-data/${fileId}`, { 
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(payload),
    })
    .then(res => res.json())
    .then(data => {
      console.log("Response from Flask:", data);
      setLindata(data);
      setLineardata(data);
    })
    .catch(err => {
      console.error("Error sending data to Flask:", err);
    });
  }, [fileId, targetColumn, modelItems, setLineardata]);

  return (
    <>
    
    </>
  );
}

export default Lin_Models;