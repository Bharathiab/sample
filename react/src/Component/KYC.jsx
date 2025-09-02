import React from "react";
import { useState } from "react";

function KYC() {
  const [pan, setPan] = useState("");
  const [error, setError] = useState("");

  const validatePan = (value) => {
    const regex = /[A-Z]{5}[0-9]{4}[A-Z]{1}/;
    return regex.test(value);
  };

  const handleSubmit = () => {
    if (!validatePan(pan)) {
      setError("Invalid PAN number");
    } else {
      alert("KYC Submitted!");
    }
  };

  return (
    <div>
      <input
        value={pan}
        onChange={(e) => setPan(e.target.value)}
        placeholder="Enter PAN"
      />
      <button onClick={handleSubmit}>Submit</button>
      {error && <p style={{ color: "red" }}>{error}</p>}
    </div>
  );
}

export default KYC;
