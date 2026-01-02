require("dotenv").config();

const express = require("express");
const cors = require("cors");
const mongoose = require("mongoose");
const nodemailer = require("nodemailer");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

const app = express();
app.use(cors());
app.use(express.json());

const JWT_SECRET = process.env.JWT_SECRET;
const PORT = process.env.PORT || 5000;

/* =========================
   MongoDB
========================= */

mongoose
  .connect(process.env.MONGO_URI)
  .then(() => console.log("MongoDB connected"))
  .catch((err) => console.error(err));

/* =========================
   Schemas & Models
========================= */

const userSchema = new mongoose.Schema({
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true },
});

const todoSchema = new mongoose.Schema(
  {
    text: { type: String, required: true },
    userId: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
  },
  { timestamps: true }
);

const bookmarkSchema = new mongoose.Schema(
  {
    title: { type: String, required: true },
    url: { type: String, required: true },
    userId: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
  },
  { timestamps: true }
);

const User = mongoose.model("User", userSchema);
const Todo = mongoose.model("Todo", todoSchema);
const Bookmark = mongoose.model("Bookmark", bookmarkSchema);

/* =========================
   Auth Middleware
========================= */

const authMiddleware = (req, res, next) => {
  const header = req.headers.authorization;
  if (!header) return res.status(401).json({ error: "No token" });

  const token = header.split(" ")[1];

  try {
    const decoded = jwt.verify(token, JWT_SECRET);
    req.userId = decoded.userId;
    next();
  } catch {
    res.status(401).json({ error: "Invalid token" });
  }
};

/* =========================
   Auth Routes
========================= */

app.post("/auth/signup", async (req, res) => {
  const { email, password } = req.body;

  const exists = await User.findOne({ email });
  if (exists) return res.status(400).json({ message: "User exists" });

  const hashed = await bcrypt.hash(password, 10);
  await new User({ email, password: hashed }).save();

  res.json({ success: true });
});

app.post("/auth/login", async (req, res) => {
  const { email, password } = req.body;

  const user = await User.findOne({ email });
  if (!user) return res.status(400).json({ message: "Invalid credentials" });

  const ok = await bcrypt.compare(password, user.password);
  if (!ok) return res.status(400).json({ message: "Invalid credentials" });

  const token = jwt.sign({ userId: user._id }, JWT_SECRET);
  res.json({ token });
});

/* =========================
   Quote
========================= */

app.get("/quote", (req, res) => {
  const quotes = [
    "Start before you feel ready.",
    "Small progress is still progress.",
    "Build first. Perfect later.",
    "Momentum beats motivation.",
  ];
  res.json({ quote: quotes[Math.floor(Math.random() * quotes.length)] });
});

/* =========================
   USER TODOS
========================= */

app.get("/user/todos", authMiddleware, async (req, res) => {
  const search = req.query.search || "";
  const todos = await Todo.find({
    userId: req.userId,
    text: { $regex: search, $options: "i" },
  }).sort({ createdAt: -1 });

  res.json(todos);
});

app.post("/user/todos", authMiddleware, async (req, res) => {
  const todo = new Todo({
    text: req.body.text,
    userId: req.userId,
  });
  await todo.save();
  res.json(todo);
});

app.delete("/user/todos/:id", authMiddleware, async (req, res) => {
  await Todo.findOneAndDelete({
    _id: req.params.id,
    userId: req.userId,
  });
  res.json({ success: true });
});

/* =========================
   USER BOOKMARKS
========================= */

app.get("/user/bookmarks", authMiddleware, async (req, res) => {
  const search = req.query.search || "";
  const bookmarks = await Bookmark.find({
    userId: req.userId,
    $or: [
      { title: { $regex: search, $options: "i" } },
      { url: { $regex: search, $options: "i" } },
    ],
  }).sort({ createdAt: -1 });

  res.json(bookmarks);
});

app.post("/user/bookmarks", authMiddleware, async (req, res) => {
  const bookmark = new Bookmark({
    title: req.body.title,
    url: req.body.url,
    userId: req.userId,
  });
  await bookmark.save();
  res.json(bookmark);
});

app.delete("/user/bookmarks/:id", authMiddleware, async (req, res) => {
  await Bookmark.findOneAndDelete({
    _id: req.params.id,
    userId: req.userId,
  });
  res.json({ success: true });
});

/* =========================
   Weather
========================= */

app.get("/weather", async (req, res) => {
  const city = req.query.city || "London";
  const response = await fetch(
    `https://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&appid=${process.env.WEATHER_API_KEY}`
  );
  res.json(await response.json());
});

/* =========================
   Help
========================= */

app.post("/help", async (req, res) => {
  const { name, email, message } = req.body;

  const transporter = nodemailer.createTransport({
    service: "gmail",
    auth: {
      user: process.env.EMAIL_USER,
      pass: process.env.EMAIL_PASS,
    },
  });

  await transporter.sendMail({
    from: email,
    to: process.env.EMAIL_USER,
    subject: `Help request from ${name}`,
    text: message,
  });

  res.json({ success: true });
});

/* =========================
   Start Server
========================= */

app.listen(PORT, () => {
  console.log(`Backend running on port ${PORT}`);
});


