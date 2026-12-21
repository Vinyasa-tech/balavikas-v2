import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import db from "./config/db";
dotenv.config();
import fileRoutes from "./routes/fileRoutes";
import classRoutes from "./routes/classRoutes";
import aboutRoutes from "./routes/aboutRoutes";

import logoRoute from "./routes/logoRoute";
import marqueeRoutes from "./routes/marqueeRoutes";

import newsCategoryRoutes from "./routes/newsCategoryRoutes";
import newsRoutes from "./routes/newsRoutes";
import carouselRoutes from "./routes/carouselRoutes";

import videoRoutes from "./routes/videoRoutes";
import sliderRoutes from "./routes/sliderRoutes";

import clubsCategoryRoutes from "./routes/clubsCategoryRoutes";
import clubsRoutes from "./routes/clubsRoutes";

import achievementRoutes from "./routes/achievementRoutes";

import testimonialRoutes from "./routes/testimonialsRoutes";

import governingBodyDepartmentRoutes from "./routes/governingBodyDepartmentRoutes";
import governingBodyRoutes from "./routes/governingBodyRoutes";
import founderMessageRoutes from "./routes/founderMessageRoutes";
import facultyRoutes from "./routes/facultyRoutes";
import trusteeRoutes from "./routes/trusteeRoutes";
import applicationRoutes from "./routes/applicationRoutes";
import galleryCategoryRoute from "./routes/galleryCategoryRoutes";
import galleryImageRoutes from "./routes/galleryImageRoute";

import feedbackRoutes from "./routes/feedbackRoutes";
import homeAboutRoutes from "./routes/homeAboutRoutes";
import authRoutes from "./routes/authRoutes";

import generalInfoRoutes from "./routes/generalInfoRoutes";
import documentsInformationRoutes from "./routes/documentsInformationRoutes";
import resultAcademicsRoutes from "./routes/resultAcademicsRoutes";
import yearResultRoutes from "./routes/yearResultRoutes";



const app = express();

app.use(cors());
app.use(express.json());

app.use("/files", fileRoutes);

// Routes
app.use("/api/classes", classRoutes);
app.use("/api/about",aboutRoutes);

app.use("/api/logo",logoRoute);
app.use("/api/marquee",marqueeRoutes);
app.use("/api/carousel", carouselRoutes);

app.use("/api/videos", videoRoutes);
app.use("/api/slider", sliderRoutes);

app.use("/api/news-category",newsCategoryRoutes);
app.use("/api/news",newsRoutes);

app.use("/api/clubs-category",clubsCategoryRoutes);
app.use("/api/clubs", clubsRoutes);
app.use("/api/achievements",achievementRoutes);

app.use("/api/governing-body-departments",governingBodyDepartmentRoutes);
app.use("/api/governing-body",governingBodyRoutes);
app.use("/api/trustees", trusteeRoutes);
app.use("/api/founder-message",founderMessageRoutes);
app.use("/api/faculty",facultyRoutes);
app.use("/api/testimonials", testimonialRoutes);
app.use("/api/application",applicationRoutes);
app.use("/api/gallery-category",galleryCategoryRoute);
app.use("/api/gallery-image", galleryImageRoutes);
app.use("/api/feedback",feedbackRoutes);

app.use("/api/home-about", homeAboutRoutes);
app.use("/api/auth",authRoutes);
app.use("/api/general-info", generalInfoRoutes);
app.use("/api/documents-information",documentsInformationRoutes);
app.use(express.json());
app.use("/api/result-academics",resultAcademicsRoutes);
app.use("/api/year-results", yearResultRoutes);
// Database Connection
// Test Database Connection
db.getConnection((err, connection) => {
  if (err) {
    console.error("Database Error:", err);
    return;
  }

  console.log("MySQL Connected");
  connection.release();
});

const PORT = Number(process.env.PORT) || 5000;

app.listen(PORT, () => {
  console.log(`Backend running at http://localhost:${PORT}`);
});