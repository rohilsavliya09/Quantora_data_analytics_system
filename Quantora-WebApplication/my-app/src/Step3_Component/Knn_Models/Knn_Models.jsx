import React from "react";
  import { useEffect, useState } from "react";

function Knn_Models({ targetColumn = '', modelItems = {}, fileId, setKnndat }) {
  const [knndata, setKnndata] = useState(null);

  useEffect(() => {
    if (!fileId || !targetColumn) return;

    const payload = {
      fileId,
      targetColumn,  // Changed from targetColumns array to single string
      modelItems
    };

    fetch(`http://localhost:5000/receive-Knn-data/${fileId}`, { 
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(payload),
    })
    .then(res => res.json())
    .then(data => {
      console.log("Response from Flask:", data);
      setKnndata(data);
      setKnndat(data);  // Note: Duplicate line, you can remove one
    })
    .catch(err => {
      console.error("Error sending data to Flask:", err);
    });
  }, [fileId, targetColumn, modelItems, setKnndat]);

  return (
   <>
   
   </>
  );
}

export default Knn_Models;