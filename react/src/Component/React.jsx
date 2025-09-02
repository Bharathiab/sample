import React, { useState, useEffect } from "react";

const initialStocks = [
  { name: "Apple", symbol: "AAPL", price: 150 },
  { name: "Tesla", symbol: "TSLA", price: 700 },
  { name: "Reliance", symbol: "RELI", price: 2500 },
  { name: "Infosys", symbol: "INFY", price: 1400 },
];

export default function StockDashboard() {
  const [stocks, setStocks] = useState(initialStocks);
  const [search, setSearch] = useState("");
  const [prevPrices, setPrevPrices] = useState({});

  // Update stock prices every 3 sec
  useEffect(() => {
    const interval = setInterval(() => {
      setStocks((oldStocks) =>
        oldStocks.map((s) => {
          const change = (Math.random() * 10 - 5).toFixed(2); // -5 to +5
          const newPrice = +(s.price + Number(change)).toFixed(2);

          return { ...s, price: newPrice };
        })
      );
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  // Track previous prices for color
  useEffect(() => {
    const prices = {};
    stocks.forEach((s) => {
      prices[s.symbol] = s.price;
    });
    setPrevPrices(prices);
  }, [stocks]);

  const filteredStocks = stocks.filter(
    (s) =>
      s.name.toLowerCase().includes(search.toLowerCase()) ||
      s.symbol.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div style={{ padding: "20px" }}>
      <h2>📈 Zebu Mini Stock Dashboard</h2>

      <input
        type="text"
        placeholder="Search stock..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        style={{ marginBottom: "10px", padding: "5px", width: "200px" }}
      />

      <table border="1" cellPadding="10">
        <thead>
          <tr>
            <th>Stock</th>
            <th>Symbol</th>
            <th>Price (₹)</th>
          </tr>
        </thead>
        <tbody>
          {filteredStocks.map((s) => {
            let color = "white";
            if (prevPrices[s.symbol] !== undefined) {
              if (s.price > prevPrices[s.symbol]) color = "green";
              else if (s.price < prevPrices[s.symbol]) color = "red";
            }

            return (
              <tr key={s.symbol}>
                <td>{s.name}</td>
                <td>{s.symbol}</td>
                <td style={{ color }}>{s.price}</td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}
