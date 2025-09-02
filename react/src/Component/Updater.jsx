import React, { useState, useEffect } from "react";

export default function Updater() {
  const [price, setPrice] = useState(100);

  useEffect(() => {
    const interval = setInterval(() => {
      setPrice((p) => {
        const change = Math.random() * 2 - 1; // -1 to +1
        return +(p + change).toFixed(2); // convert back to number
      });
    }, 2000);

    return () => clearInterval(interval);
  }, []);

  return <h2>Live Price: ₹{price.toFixed(2)}</h2>;
}
