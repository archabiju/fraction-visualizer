import React, { useState } from "react";
import { ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip } from "recharts";

const Comparison = () => {
  // State for two fractions
  const [fractions, setFractions] = useState([
    { name: "Fraction 1", numerator: 1, denominator: 2 },
    { name: "Fraction 2", numerator: 3, denominator: 4 },
  ]);

  // Update numerator or denominator based on input
  const handleInputChange = (index, key, value) => {
    const newFractions = [...fractions];
    newFractions[index][key] = Number(value);
    setFractions(newFractions);
  };

  // Compute fraction values for chart and number line
  const data = fractions.map((f) => ({
    name: f.name,
    value: f.denominator === 0 ? 0 : f.numerator / f.denominator,
  }));

  return (
    <section className="calc-section comparison-section" style={{ maxWidth: "600px", margin: "0 auto", padding: "20px" }}>
      <h2 style={{ textAlign: "center" }}>Fraction Comparison</h2>
      <p style={{ textAlign: "center" }}>Compare fractions visually using number line and bar chart</p>

      {/* Fraction inputs */}
      <div style={{ display: "flex", justifyContent: "center", gap: "30px", marginBottom: "20px" }}>
        {fractions.map((f, index) => (
          <div key={index} style={{ textAlign: "center" }}>
            <p>{f.name}</p>
            <input
              type="number"
              value={f.numerator}
              onChange={(e) => handleInputChange(index, "numerator", e.target.value)}
              style={{ width: "60px", marginRight: "5px", textAlign: "center" }}
            />
            /
            <input
              type="number"
              value={f.denominator}
              onChange={(e) => handleInputChange(index, "denominator", e.target.value)}
              style={{ width: "60px", marginLeft: "5px", textAlign: "center" }}
            />
          </div>
        ))}
      </div>

      {/* Number line */}
      <div className="number-line" style={{ display: "flex", justifyContent: "space-around", marginBottom: "30px" }}>
        {data.map((f, index) => (
          <div key={index} className="number-line-item" style={{ textAlign: "center" }}>
            <span className="fraction-label" style={{ fontWeight: 600 }}>
              {fractions[index].numerator}/{fractions[index].denominator}
            </span>
            <div
              className="fraction-bar"
              style={{
                width: `${Math.min(f.value * 100, 100)}%`,
                height: "20px",
                backgroundColor: "#4caf50",
                borderRadius: "6px",
                marginTop: "5px",
              }}
            ></div>
          </div>
        ))}
      </div>

      {/* Bar chart */}
      <div className="chart-container" style={{ width: "100%", height: "250px" }}>
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={data} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
            <XAxis dataKey="name" />
            <YAxis type="number" domain={[0, 1]} />
            <Tooltip formatter={(value) => value.toFixed(2)} />
            <Bar dataKey="value" fill="#4caf50" barSize={40} />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </section>
  );
};

export default Comparison;
