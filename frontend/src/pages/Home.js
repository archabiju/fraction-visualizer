import React from "react";
import { useNavigate } from "react-router-dom";

const Home = () => {
  const navigate = useNavigate();

  const topics = [
    { 
      title: "Fraction → Decimal", 
      description: "Convert fractions to decimals instantly.", 
      path: "./FractionOperations",
      color: "#6C5CE7" 
    },
    { 
      title: "Decimal → Fraction", 
      description: "Convert decimals to fractions easily.", 
      path: "./DecimalConversion", 
      color: "#00B894" 
    },
    { 
      title: "Fraction Comparison", 
      description: "Compare fractions visually using number line & chart.", 
      path: "/comparison", 
      color: "#FF7675" 
    }
  ];

  return (
    <section style={{ padding: "60px 20px", minHeight: "90vh", background: "#f5f6fa" }}>
      <div style={{ textAlign: "center", marginBottom: "50px" }}>
        <h1 style={{ fontSize: "3rem", marginBottom: "15px", color: "#2d3436" }}>
          Welcome to the Fraction Visualizer
        </h1>
        <p style={{ fontSize: "1.2rem", maxWidth: "700px", margin: "0 auto", color: "#636e72" }}>
          Learn fractions interactively! Click on any topic below to explore its concepts in detail.
        </p>
      </div>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
          gap: "30px",
          maxWidth: "1000px",
          margin: "0 auto"
        }}
      >
        {topics.map((topic, index) => (
          <div
            key={index}
            onClick={() => navigate(topic.path)}
            style={{
              cursor: "pointer",
              padding: "30px 25px",
              borderRadius: "15px",
              background: "#fff",
              boxShadow: "0 8px 25px rgba(0,0,0,0.1)",
              borderLeft: `10px solid ${topic.color}`,
              transition: "all 0.3s ease",
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.transform = "translateY(-8px)";
              e.currentTarget.style.boxShadow = "0 15px 35px rgba(0,0,0,0.15)";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = "translateY(0)";
              e.currentTarget.style.boxShadow = "0 8px 25px rgba(0,0,0,0.1)";
            }}
          >
            <h2 style={{ color: topic.color, marginBottom: "15px", fontSize: "1.8rem" }}>
              {topic.title}
            </h2>
            <p style={{ fontSize: "1.1rem", color: "#636e72", lineHeight: "1.5" }}>
              {topic.description}
            </p>
            <div
              style={{
                marginTop: "20px",
                padding: "8px 20px",
                display: "inline-block",
                backgroundColor: topic.color,
                color: "#fff",
                borderRadius: "50px",
                fontWeight: "600",
                transition: "all 0.3s ease"
              }}
            >
              Explore
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Home;
