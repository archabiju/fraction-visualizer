import React, { useState } from "react";
import {
  PieChart, Pie, Cell, Tooltip, ResponsiveContainer, BarChart, Bar, XAxis, YAxis
} from "recharts";
import { DndProvider, useDrag, useDrop } from "react-dnd";
import { HTML5Backend } from "react-dnd-html5-backend";

// Draggable number component
const DraggableNumber = ({ value, type }) => {
  const [{ isDragging }, drag] = useDrag(() => ({
    type: type,
    item: { value },
    collect: (monitor) => ({ isDragging: !!monitor.isDragging() })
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
        fontWeight: 600
      }}
    >
      {value}
    </span>
  );
};

// Droppable input component
const DroppableInput = ({ value, onChange, type }) => {
  const [{ isOver }, drop] = useDrop(() => ({
    accept: type,
    drop: (item) => onChange(item.value),
    collect: (monitor) => ({ isOver: !!monitor.isOver })
  }));

  return (
    <input
      ref={drop}
      value={value}
      onChange={(e) => onChange(+e.target.value)}
      style={{
        width: "60px",
        padding: "8px",
        margin: "2px",
        borderRadius: "6px",
        border: "1px solid #cfd8dc",
        textAlign: "center",
        backgroundColor: isOver ? "#d0f0ff" : "#f7f9fb",
        outline: "none"
      }}
    />
  );
};

const FractionOperations = () => {
  const [num1, setNum1] = useState(1);
  const [den1, setDen1] = useState(2);
  const [num2, setNum2] = useState(1);
  const [den2, setDen2] = useState(3);
  const [result, setResult] = useState(null);
  const [operation, setOperation] = useState("add");

  const calculateResult = () => {
    let resNum, resDen;
    switch (operation) {
      case "add":
        resNum = num1 * den2 + num2 * den1;
        resDen = den1 * den2;
        break;
      case "subtract":
        resNum = num1 * den2 - num2 * den1;
        resDen = den1 * den2;
        break;
      case "multiply":
        resNum = num1 * num2;
        resDen = den1 * den2;
        break;
      case "divide":
        resNum = num1 * den2;
        resDen = den1 * num2;
        break;
      default:
        resNum = 0;
        resDen = 1;
    }
    setResult({ numerator: resNum, denominator: resDen });
  };

  const pieData = [
    { name: "Fraction 1", value: (num1 / den1) * 100 },
    { name: "Fraction 2", value: (num2 / den2) * 100 },
    result ? { name: "Result", value: (result.numerator / result.denominator) * 100 } : null
  ].filter(Boolean);

  const colors = ["#2d89ef", "#ff7f50", "#ffd700"];

  const numberLineData = [
    { name: "Fraction 1", value: num1 / den1 },
    { name: "Fraction 2", value: num2 / den2 },
    result ? { name: "Result", value: result.numerator / result.denominator } : null
  ].filter(Boolean);

  return (
    <DndProvider backend={HTML5Backend}>
      <section className="calc-section">
        <h2>Fraction Operations</h2>

        {/* Fraction Input */}
        <div style={{ textAlign: "center", marginBottom: "20px" }}>
          <DroppableInput value={num1} onChange={setNum1} type="num1" /> /
          <DroppableInput value={den1} onChange={setDen1} type="den1" />
          <span style={{ margin: "0 10px", fontWeight: 600 }}>
            {operation === "add" ? "+" : operation === "subtract" ? "-" : operation === "multiply" ? "×" : "÷"}
          </span>
          <DroppableInput value={num2} onChange={setNum2} type="num2" /> /
          <DroppableInput value={den2} onChange={setDen2} type="den2" />
          <div style={{ marginTop: "10px" }}>
            <select value={operation} onChange={(e) => setOperation(e.target.value)}>
              <option value="add">Add</option>
              <option value="subtract">Subtract</option>
              <option value="multiply">Multiply</option>
              <option value="divide">Divide</option>
            </select>
            <button onClick={calculateResult} style={{ marginLeft: "10px" }}>Calculate</button>
          </div>
        </div>

        {/* Result */}
        {result && (
          <p style={{ fontWeight: 600, fontSize: "1.2rem" }}>
            Result: {result.numerator}/{result.denominator} ≈ {(result.numerator / result.denominator).toFixed(2)}
          </p>
        )}
                {/* Draggable Numbers */}
        <div style={{ textAlign: "center", marginTop: "30px" }}>
          <h3>Interactive Numerators/Denominators</h3>
          <p>Drag numbers into the fraction inputs:</p>
          <div style={{ display: "flex", justifyContent: "center", flexWrap: "wrap", gap: "10px", marginTop: "10px" }}>
            {[1, 2, 3, 4, 5].map((n) => (
              <DraggableNumber key={n} value={n} type="num1" />
            ))}
            {[6, 7, 8, 9, 10].map((n) => (
              <DraggableNumber key={"d" + n} value={n} type="den1" />
            ))}
          </div>
        </div>


        {/* Charts Side by Side */}
        <div style={{ display: "flex", justifyContent: "space-around", gap: "30px", flexWrap: "wrap", marginTop: "30px" }}>
          {/* Pie Chart */}
          <div style={{ flex: "1 1 300px", minWidth: "300px", textAlign: "center" }}>
            <h3>Pie Chart Visualization</h3>
            <ResponsiveContainer width="100%" height={250}>
              <PieChart>
                <Tooltip />
                <Pie data={pieData} dataKey="value" nameKey="name" outerRadius={80}>
                  {pieData.map((entry, index) => (
                    <Cell key={index} fill={colors[index % colors.length]} />
                  ))}
                </Pie>
              </PieChart>
            </ResponsiveContainer>
          </div>

          {/* Number Line */}
          <div style={{ flex: "1 1 300px", minWidth: "300px", textAlign: "center" }}>
            <h3>Number Line Visualization</h3>
            <ResponsiveContainer width="100%" height={250}>
              <BarChart data={numberLineData}>
                <XAxis dataKey="name" />
                <YAxis type="number" domain={[0, 1]} />
                <Tooltip formatter={(value) => value.toFixed(2)} />
                <Bar dataKey="value" fill="#2d89ef" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

      </section>
    </DndProvider>
  );
};

export default FractionOperations;
