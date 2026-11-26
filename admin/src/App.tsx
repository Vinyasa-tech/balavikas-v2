import React from "react";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import AdminLayout from "./components/admin/layout/AdminLayout";
import Login from "@/pages/Login";
import Dashboard from "@/pages/Dashboard";
import Admissions from "@/pages/Admissions";
import Class from "./pages/Class";
// import News from "./pages/News";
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
import FacultyMember from "./components/admin/governingBody/FacultyMember";

import Achievements from "./pages/Achievements";
import Testimonials from "@/pages/Testimonials";
import Logout from "./pages/Logout";

import MandatoryPublicDisclosure from "./pages/MandatoryPublicDisclosure";

import GeneralInfo from "@/components/admin/MandatoryPublicDisclosure/GeneralInfo";
import DocumentsInformation from "@/components/admin/MandatoryPublicDisclosure/DocumentsInformation";
import ResultAcademics from "@/components/admin/MandatoryPublicDisclosure/ResultAcademics";
import YearResult from "./components/admin/MandatoryPublicDisclosure/YearResult";


// Protected Route Component
const PrivateRoute = ({ children }: { children: React.ReactNode }) => {
  const token = sessionStorage.getItem("adminToken");
  return token ? <>{children}</> : <Navigate to="/login" replace />;
};

function App() {
  return (
    <>
      <BrowserRouter>
        <Routes>
          {/* Login Route - No Layout */}
          <Route path="/login" element={<Login />} />

          {/* Protected Admin Routes with Layout */}

          <Route path="/" element={
            <PrivateRoute>
              <AdminLayout />
            </PrivateRoute>}>
            {/* Redirect root to dashboard */}
            <Route index element={<Navigate to="/dashboard" replace />} />

            {/* Admin Pages */}
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="admissions" element={<Admissions />} />
            <Route path="class" element={<Class />} />
            <Route path="feedback" element={<Feedback />} />
            {/* <Route path="news" element={<News />} /> */}

            <Route path="/video-section" element={<VideoSectionPage />} />
            <Route path="/slider-section" element={<SliderSectionPage />} />

            <Route path="/news-category" element={<NewsCategory />} />
            <Route path="/news-form" element={<NewsFormPage />} />
            <Route path="/clubs-category" element={<ClubsCategory />} />
            <Route path="/clubs" element={<Clubs />} />

            <Route path="/headersetting" element={<Logo />} />
            <Route path="/logo-settings" element={<LogoSettings />} />
            <Route path="/marquee-settings" element={<MarqueeSettings />} />
            <Route
              path="/carousel-settings"
              element={<CarouselSettings />}
            />

            <Route path="/governing-body" element={<GoverningBodyForm />} />
                   <Route path="/faculty-member"element={<FacultyMember />}/>
            
           {/* About Management */}
           <Route path="home-about" element={<HomeAbout />} />
          <Route path="about" element={<About/>} /> 

            <Route path="/gallery-category" element={<GalleryCategory />} />
            <Route path="/gallery-image" element={<GalleryImage />} />

            <Route path="/achievements" element={<Achievements />} />

            <Route path="/testimonials" element={<Testimonials />} />
            <Route path="/logout" element={<Logout />} />
           {/* Mandatory Public Disclosure */}

<Route path="mandatory-public-disclosure" element={<MandatoryPublicDisclosure />}/>
<Route path="general-info" element={<GeneralInfo />}/>
<Route path="documents-information"element={<DocumentsInformation />}/>
<Route path="result-academics" element={<ResultAcademics />}/>
<Route path="year-result" element={<YearResult />} />

            {/* Catch all - redirect to dashboard */}
            <Route path="*" element={<Navigate to="/dashboard" replace />} />

           
          </Route>
        </Routes>
      </BrowserRouter>
    </>
  );
}

export default App;