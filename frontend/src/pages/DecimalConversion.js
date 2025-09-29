import React, { useState } from "react";
import { DndProvider, useDrag, useDrop } from "react-dnd";
import { HTML5Backend } from "react-dnd-html5-backend";

// Utility function: Convert decimal to fraction
function decimalToFraction(value, maxDen = 1000) {
  if (!value) return { n: 0, d: 1 };
  let tolerance = 1.0e-8;
  let h1 = 1,
    h2 = 0;
  let k1 = 0,
    k2 = 1;
  let b = value;
  do {
    let a = Math.floor(b);
    let aux = h1;
    h1 = a * h1 + h2;
    h2 = aux;
    aux = k1;
    k1 = a * k1 + k2;
    k2 = aux;
    b = 1 / (b - a);
  } while (Math.abs(value - h1 / k1) > value * tolerance && k1 < maxDen);
  return { n: h1, d: k1 };
}

// Draggable number component
const DraggableNumber = ({ value }) => {
  const [{ isDragging }, drag] = useDrag(() => ({
    type: "number",
    item: { value },
    collect: (monitor) => ({ isDragging: !!monitor.isDragging() }),
  }));

  return (
    <span
      ref={drag}
      style={{
        display: "inline-block",
        padding: "8px 12px",
        margin: "5px",
        background: "#2d89ef",
        color: "#fff",
        borderRadius: "6px",
        cursor: "move",
        opacity: isDragging ? 0.5 : 1,
        fontWeight: 600,
      }}
    >
      {value}
    </span>
  );
};

// Droppable input component
const DroppableInput = ({ value, onChange }) => {
  const [{ isOver }, drop] = useDrop(() => ({
    accept: "number",
    drop: (item) => onChange(item.value),
    collect: (monitor) => ({ isOver: !!monitor.isOver }),
  }));

  return (
    <input
      ref={drop}
      type="number"
      value={value}
      onChange={(e) => onChange(Number(e.target.value))}
      style={{
        width: "60px",
        padding: "8px",
        marginRight: "5px",
        borderRadius: "6px",
        border: "1px solid #cfd8dc",
        textAlign: "center",
        backgroundColor: isOver ? "#d0f0ff" : "#f7f9fb",
        outline: "none",
      }}
    />
  );
};

export default function DecimalConversion() {
  // Fraction → Decimal
  const [fractionNum, setFractionNum] = useState(1);
  const [fractionDen, setFractionDen] = useState(2);
  const [decimalValue, setDecimalValue] = useState(null);

  // Decimal → Fraction
  const [decimalInput, setDecimalInput] = useState("");
  const [resultNum, setResultNum] = useState(null);
  const [resultDen, setResultDen] = useState(null);
  const [decimalFractionValue, setDecimalFractionValue] = useState(null);

  const computeToDecimal = () => {
    if (fractionDen === 0) return setDecimalValue(null);
    const val = fractionNum / fractionDen;
    setDecimalValue(val);
  };

  const convertFromDecimal = () => {
    if (!decimalInput) return;
    const value = parseFloat(decimalInput);
    if (isNaN(value)) return;
    const frac = decimalToFraction(value);
    setResultNum(frac.n);
    setResultDen(frac.d);
    setDecimalFractionValue(value);
  };

  // Chart component
  const DecimalChart = ({ value }) => {
    if (value === null) return null;
    return (
      <div style={{ marginTop: "10px", textAlign: "center" }}>
        <div
          style={{
            width: "100%",
            height: "25px",
            background: "#e0e0e0",
            borderRadius: "12px",
            overflow: "hidden",
          }}
        >
          <div
            style={{
              width: `${Math.min(100, value * 100)}%`,
              height: "100%",
              background: "#2d89ef",
              textAlign: "center",
              color: "#fff",
              fontWeight: 600,
              lineHeight: "25px",
            }}
          >
            {value.toFixed(3)}
          </div>
        </div>
        <p style={{ marginTop: "5px", color: "#555" }}>Decimal value</p>
      </div>
    );
  };

  // Common button style
  const buttonStyle = {
    padding: "8px 12px",
    borderRadius: "6px",
    border: "none",
    background: "#2d89ef",
    color: "#fff",
    cursor: "pointer",
    marginLeft: "5px",
  };

  // Common result display style
  const resultStyle = {
    fontWeight: 600,
    marginTop: "10px",
    textAlign: "center",
    fontSize: "16px",
  };

  return (
    <DndProvider backend={HTML5Backend}>
      <div style={{ maxWidth: "900px", margin: "0 auto", padding: "20px" }}>
        <h2 style={{ textAlign: "center", marginBottom: "30px" }}>
          Decimal Conversion
        </h2>

        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            justifyContent: "space-around",
            gap: "30px",
          }}
        >
          {/* Fraction → Decimal */}
          <div style={{ flex: "1 1 350px", minWidth: "300px", textAlign: "center" }}>
            <p style={{ fontWeight: 600 }}>Fraction → Decimal</p>
            <div style={{ display: "flex", justifyContent: "center", alignItems: "center", marginBottom: "15px" }}>
              <DroppableInput value={fractionNum} onChange={setFractionNum} /> /{" "}
              <DroppableInput value={fractionDen} onChange={setFractionDen} />
              <button style={buttonStyle} onClick={computeToDecimal}>
                Convert
              </button>
            </div>
            <DecimalChart value={decimalValue} />
            {decimalValue !== null && (
              <p style={resultStyle}>Result: {decimalValue.toFixed(3)}</p>
            )}
          </div>

          {/* Decimal → Fraction */}
          <div style={{ flex: "1 1 350px", minWidth: "300px", textAlign: "center" }}>
            <p style={{ fontWeight: 600 }}>Decimal → Fraction</p>
            <div style={{ display: "flex", justifyContent: "center", alignItems: "center", marginBottom: "15px" }}>
              <input
                type="text"
                placeholder="e.g. 0.75 or 1.25"
                value={decimalInput}
                onChange={(e) => setDecimalInput(e.target.value)}
                style={{
                  padding: "8px",
                  width: "120px",
                  borderRadius: "6px",
                  border: "1px solid #cfd8dc",
                  textAlign: "center",
                }}
              />
              <button style={buttonStyle} onClick={convertFromDecimal}>
                Convert
              </button>
            </div>
            <DecimalChart value={decimalFractionValue} />
            {resultNum !== null && resultDen !== null && (
              <p style={resultStyle}>
                Result: {resultNum} / {resultDen}
              </p>
            )}
          </div>
        </div>

        {/* Draggable Numbers */}
        <div style={{ textAlign: "center", marginTop: "30px" }}>
          <h3>Drag Numbers into Fraction Inputs</h3>
          <div
            style={{
              display: "flex",
              justifyContent: "center",
              flexWrap: "wrap",
              gap: "10px",
              marginTop: "10px",
            }}
          >
            {[1, 2, 3, 4, 5].map((n) => (
              <DraggableNumber key={n} value={n} />
            ))}
            {[6, 7, 8, 9, 10].map((n) => (
              <DraggableNumber key={"d" + n} value={n} />
            ))}
          </div>
        </div>
      </div>
    </DndProvider>
  );
}
