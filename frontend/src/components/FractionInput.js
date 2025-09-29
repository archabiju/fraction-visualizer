import React from "react";

export default function FractionInput({ numerator, denominator, setNumerator, setDenominator }) {
  return (
    <div className="fraction-input">
      <input
        type="number"
        value={numerator}
        onChange={(e) => setNumerator(Number(e.target.value))}
        className="num-input"
        aria-label="numerator"
      />
      <div className="fraction-line"></div>
      <input
        type="number"
        value={denominator}
        onChange={(e) => {
          const val = Number(e.target.value);
          setDenominator(val === 0 ? 1 : val); // avoid 0 denominator in UI
        }}
        className="den-input"
        aria-label="denominator"
      />
    </div>
  );
}
