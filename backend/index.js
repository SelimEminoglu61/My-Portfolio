import { createRequire } from "module";
import { getPublicProjects } from "./services/github-projects.js";
const require = createRequire(import.meta.url);

require("dotenv").config();

const express = require("express");
const app = express();
const cors = require("cors");

app.use(express.json());
app.use(cors());

app.get("/api/contact", (req, res) => {
  res.send(process.env.MY_NUMBER);
});

app.get("/api/myprojects", async (req, res) => {
  try {
    res.json({ data: await getPublicProjects() });
  } catch (error) {
    console.error("GitHub project list unavailable:", error.status ?? error.name);
    res.status(503).json({ error: "The GitHub project list is temporarily unavailable." });
  }
});

app.get("/", (req, res) => {
  res.json("Server is running");
});

const port = process.env.PORT || 3000;
app.listen(port, () => {
  console.log(`Sunucu ${port} portunda çalışıyor. Link: http://localhost:3000`);
});
