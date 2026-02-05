import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import mongoose from "mongoose";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;
const MONGODB_URI = process.env.MONGODB_URI || "";

app.use(cors());
app.use(express.json());

// Simple Mongoose models for portfolio data
const projectSchema = new mongoose.Schema(
  {
    title: String,
    description: String,
    techStack: [String],
    githubUrl: String,
    liveUrl: String,
    featured: { type: Boolean, default: false },
    sortOrder: { type: Number, default: 0 },
  },
  { timestamps: true }
);

const Project = mongoose.model("Project", projectSchema);

const aboutSchema = new mongoose.Schema(
  {
    name: String,
    role: String,
    summary: String,
    location: String,
    email: String,
  },
  { timestamps: true }
);

const About = mongoose.model("About", aboutSchema);

const contactMessageSchema = new mongoose.Schema(
  {
    name: String,
    email: String,
    message: String,
  },
  { timestamps: true }
);

const ContactMessage = mongoose.model("ContactMessage", contactMessageSchema);

// Routes
app.get("/api/health", (_req, res) => {
  res.json({ status: "ok" });
});

app.get("/api/about", async (_req, res) => {
  try {
    const about = await About.findOne().sort({ createdAt: -1 }).lean();
    res.json(about || null);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Failed to fetch about info" });
  }
});

app.get("/api/projects", async (_req, res) => {
  try {
    const projects = await Project.find().sort({ featured: -1, sortOrder: 1 }).lean();
    res.json(projects);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Failed to fetch projects" });
  }
});

app.post("/api/contact", async (req, res) => {
  try {
    const { name, email, message } = req.body;
    if (!name || !email || !message) {
      return res.status(400).json({ error: "All fields are required" });
    }

    const saved = await ContactMessage.create({ name, email, message });
    res.status(201).json({ success: true, id: saved._id });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Failed to send message" });
  }
});

async function start() {
  try {
    if (!MONGODB_URI) {
      console.warn("MONGODB_URI is not set. Server will run without DB connection.");
    } else {
      await mongoose.connect(MONGODB_URI);
      console.log("Connected to MongoDB");
    }

    app.listen(PORT, () => {
      console.log(`Server running on http://localhost:${PORT}`);
    });
  } catch (err) {
    console.error("Failed to start server:", err);
    process.exit(1);
  }
}

start();

