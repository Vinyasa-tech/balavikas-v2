
import React from "react";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";

import AdminLayout from "./components/admin/layout/AdminLayout";

import Login from "@/pages/Login";
import Dashboard from "@/pages/Dashboard";
import Admissions from "@/pages/Admissions";
import Class from "./pages/Class";
import Feedback from "./pages/Feedback";

import ClubsCategory from "@/components/admin/clubs/ClubsCategory";
import Clubs from "@/components/admin/clubs/ClubsForm";

import VideoSectionPage from "@/components/admin/VideoAndSlider/VideoSection";
import SliderSectionPage from "@/components/admin/VideoAndSlider/SliderSection";

import NewsCategory from "./components/admin/news/NewsCategory";
import NewsFormPage from "./components/admin/news/NewsForm";

import Logo from "./pages/Logo";
import LogoSettings from "./components/admin/logo/LogoSettings";
import MarqueeSettings from "./components/admin/logo/MarqueeSettings";
import CarouselSettings from "./components/admin/logo/CarouselSettings";

import HomeAbout from "@/components/admin/about/HomeAbout";
import About from "./components/admin/about/AboutUsPage";

import GalleryCategory from "./components/admin/gallery/GalleryCategory";
import GalleryImage from "./components/admin/gallery/GalleryImage";

import GoverningBodyForm from "./components/admin/governingBody/GoverningBodyForm";
import GoverningBodyDepartment from "./components/admin/governingBody/GoverningBodyDepartment";
import FacultyMember from "./components/admin/governingBody/FacultyMember";
import Trustee from "@/components/admin/governingBody/Trustee";

import Achievements from "./pages/Achievements";
import Testimonials from "@/pages/Testimonials";
import Logout from "./pages/Logout";

import MandatoryPublicDisclosure from "./pages/MandatoryPublicDisclosure";

import GeneralInfo from "@/components/admin/MandatoryPublicDisclosure/GeneralInfo";
import DocumentsInformation from "@/components/admin/MandatoryPublicDisclosure/DocumentsInformation";
import ResultAcademics from "@/components/admin/MandatoryPublicDisclosure/ResultAcademics";
import YearResult from "./components/admin/MandatoryPublicDisclosure/YearResult";

// ================= PROTECTED ROUTE =================

const PrivateRoute = ({ children }: { children: React.ReactNode }) => {
  const token = sessionStorage.getItem("adminToken");

  return token ? <>{children}</> : <Navigate to="/login" replace />;
};

// ================= APP =================

function App() {
  return (
    <BrowserRouter>
      <Routes>

        {/* LOGIN */}

        <Route path="/login" element={<Login />} />

        {/* ADMIN LAYOUT */}

        <Route
          path="/"
          element={
            <PrivateRoute>
              <AdminLayout />
            </PrivateRoute>
          }
        >

          <Route index element={<Navigate to="/dashboard" replace />} />

          {/* DASHBOARD */}

          <Route path="dashboard" element={<Dashboard />} />
          <Route path="admissions" element={<Admissions />} />
          <Route path="class" element={<Class />} />
          <Route path="feedback" element={<Feedback />} />

          {/* VIDEO & SLIDER */}

          <Route path="video-section" element={<VideoSectionPage />} />
          <Route path="slider-section" element={<SliderSectionPage />} />

          {/* NEWS */}

          <Route path="news-category" element={<NewsCategory />} />
          <Route path="news-form" element={<NewsFormPage />} />

          {/* CLUBS */}

          <Route path="clubs-category" element={<ClubsCategory />} />
          <Route path="clubs" element={<Clubs />} />

          {/* LOGO SETTINGS */}

          <Route path="headersetting" element={<Logo />} />
          <Route path="logo-settings" element={<LogoSettings />} />
          <Route path="marquee-settings" element={<MarqueeSettings />} />
          <Route path="carousel-settings" element={<CarouselSettings />} />

          {/* GOVERNING BODY */}

          <Route path="governing-body" element={<GoverningBodyForm />} />

          <Route
            path="governing-body-department"
            element={<GoverningBodyDepartment />}
          />

          <Route path="faculty-member" element={<FacultyMember />} />
       <Route path="/trustee" element={<Trustee />}/>
       
          {/* ABOUT */}

          <Route path="home-about" element={<HomeAbout />} />
          <Route path="about" element={<About />} />

          {/* GALLERY */}

          <Route path="gallery-category" element={<GalleryCategory />} />
          <Route path="gallery-image" element={<GalleryImage />} />

          {/* ACHIEVEMENTS & TESTIMONIALS */}

          <Route path="achievements" element={<Achievements />} />
          <Route path="testimonials" element={<Testimonials />} />

          {/* MANDATORY PUBLIC DISCLOSURE */}

          <Route
            path="mandatory-public-disclosure"
            element={<MandatoryPublicDisclosure />}
          />

          <Route path="general-info" element={<GeneralInfo />} />

          <Route
            path="documents-information"
            element={<DocumentsInformation />}
          />

          <Route path="result-academics" element={<ResultAcademics />} />

          <Route path="year-result" element={<YearResult />} />

          {/* LOGOUT */}

          <Route path="logout" element={<Logout />} />

          {/* CATCH ALL */}

          <Route path="*" element={<Navigate to="/dashboard" replace />} />

        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
