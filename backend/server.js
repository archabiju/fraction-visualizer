const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const bcrypt = require("bcryptjs");
const bodyParser = require("body-parser");

const app = express();
const PORT = process.env.PORT || 5000;

// Middlewares
app.use(cors());
app.use(bodyParser.json());

// MongoDB Connection
mongoose.connect("mongodb://127.0.0.1:27017/fractionVisualizer", {
  useNewUrlParser: true,
  useUnifiedTopology: true
})
.then(() => console.log("MongoDB connected"))
.catch(err => console.log(err));

// User Schema
const userSchema = new mongoose.Schema({
  name: { type: String },
  email: { type: String, required: true, unique: true },
  passwordHash: { type: String, required: true },
});

const User = mongoose.model("User", userSchema);

// Routes
app.post("/api/register", async (req, res) => {
  const { name, email, password } = req.body;
  const passwordHash = await bcrypt.hash(password, 10);
  try {
    const user = new User({ name, email, passwordHash });
    await user.save();
    res.status(201).json({ message: "User registered successfully" });
  } catch (err) {
    res.status(400).json({ error: "User already exists" });
  }
});

app.post("/api/login", async (req, res) => {
  const { email, password } = req.body;
  const user = await User.findOne({ email });
  if (!user) return res.status(400).json({ error: "User not found" });
  const isMatch = await bcrypt.compare(password, user.passwordHash);
  if (!isMatch) return res.status(400).json({ error: "Invalid credentials" });
  res.json({ message: "Login successful", userId: user._id });
});

// Start server
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
// Fraction Addition Route
app.post("/api/add", (req, res) => {
  const { num1, den1, num2, den2 } = req.body;

  if (!num1 || !den1 || !num2 || !den2) {
    return res.status(400).json({ error: "All fraction fields are required" });
  }

  // Calculate result
  const numerator = num1 * den2 + num2 * den1;
  const denominator = den1 * den2;

  // Simplify fraction
  const gcd = (a, b) => b === 0 ? a : gcd(b, a % b);
  const commonDivisor = gcd(numerator, denominator);

  res.json({
    numerator: numerator / commonDivisor,
    denominator: denominator / commonDivisor
  });
});
app.use(cors({
  origin: "https://fraction-visualizer-abrz.vercel.app" // your frontend URL
}));
