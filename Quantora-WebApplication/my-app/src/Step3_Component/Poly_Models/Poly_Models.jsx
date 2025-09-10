
  import { useEffect, useState } from "react";

function Poly_Models({ targetColumn = '', modelItems = {}, fileId, setPolydat }) {
  const [polydata, setPolydata] = useState(null);

  useEffect(() => {
    if (!fileId || !targetColumn) return;

    const payload = {
      fileId,
      targetColumn,  // Changed from targetColumns array to single string
      modelItems
    };

    fetch(`http://localhost:5000/receive-poly-data/${fileId}`, { 
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(payload),
    })
    .then(res => res.json())
    .then(data => {
      console.log("Response from Flask:", data);
      setPolydata(data);  // Fixed state variable name to match setter
      setPolydat(data);  // This line is redundant, you might want to remove one
    })
    .catch(err => {
      console.error("Error sending data to Flask:", err);
    });
  }, [fileId, targetColumn, modelItems, setPolydat]);

  return (
    <>
    </>
  );
}

export default Poly_Models;