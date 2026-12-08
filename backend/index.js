import { createRequire } from "module";
import { getPublicProjects } from "./services/github-projects.js";
const require = createRequire(import.meta.url);

require("dotenv").config();

const express = require("express");
const app = express();
const nodemailer = require("nodemailer");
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

const postCors = {
  origin: ["https://selim-eminoglu-portfolio.vercel.app"],
  methods: ["GET", "POST", "PUT", "DELETE", "PATCH", "OPTIONS"],
  allowedHeaders: ["Content-Type", "Authorization"],
  credentials: false,
};

app.post("/", cors(postCors), async (req, res) => {
  const gelenVeri = req.body;

  let bilgiler = {
    from: "1967selim61@gmail.com",
    to: "selim.eminoglu.9257@gmail.com",
    subject: "Portfolyo Mail Service",
    text:
      gelenVeri.name +
      " " +
      gelenVeri.surname +
      "\n" +
      gelenVeri.email +
      "\n" +
      gelenVeri.message,
  };

  let transporter = nodemailer.createTransport({
    service: "Gmail",
    auth: {
      user: process.env.EMAIL_USER,
      pass: process.env.EMAIL_PASS,
    },
  });

  try {
    await transporter.verify();

    const info = await transporter.sendMail(bilgiler);
    console.log("E-posta gönderildi:", info.response);
    res.status(200).json(gelenVeri);
  } catch (error) {
    console.error("Transporter doğrulama hatası:", error);
    res.status(500).json({ error: "Transporter doğrulama hatası" });
  }
});

const port = process.env.PORT || 3000;
app.listen(port, () => {
  console.log(`Sunucu ${port} portunda çalışıyor. Link: http://localhost:3000`);
});
