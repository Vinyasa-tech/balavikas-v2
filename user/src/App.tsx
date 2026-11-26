
import React, { Suspense, lazy } from "react";
import {
  BrowserRouter as Router,
  Routes,
  Route,
  Navigate,
} from "react-router-dom";

import UserLayout from "./components/layout/UserLayout";

// Lazy Loaded Pages
const Home = lazy(() => import("./page/Home"));
const AboutPage = lazy(() => import("./page/About"));
const Campus = lazy(() => import("./page/Campus"));
const Clubs = lazy(() => import("./page/Club"));
const ClubDetail = lazy(() => import("./components/clubs/ClubDetail"));

const Admission = lazy(() => import("./page/Admission"));
const ApplicationForm = lazy(
  () => import("./components/admission/Admissionform")
);

const Contact = lazy(() => import("./page/Contact"));

const News = lazy(() => import("./page/News"));


// Mandatory Public Disclosure
const Mandatory = lazy(() => import("./page/Mandatory"));

function App() {
  return (
    <Router>
      <Suspense
        fallback={
          <div className="flex h-screen items-center justify-center text-xl font-semibold text-[#204B86]">
            Loading...
          </div>
        }
      >
        <Routes>
          <Route element={<UserLayout />}>

            {/* Home */}
            <Route path="/" element={<Home />} />

            {/* About */}
            <Route path="/about/*" element={<AboutPage />} />

            {/* Campus */}
            <Route path="/campus" element={<Campus />} />

            {/* Clubs */}
            <Route path="/clubs" element={<Clubs />} />
            <Route path="/clubs/:id" element={<ClubDetail />} />

            {/* Admissions */}
            <Route path="/admissions" element={<Admission />} />
            <Route
              path="/admissions/application-form"
              element={<ApplicationForm />}
            />

            {/* Contact */}
            <Route path="/contact" element={<Contact />} />


            {/* Mandatory Public Disclosure */}
            <Route path="/mandatory" element={<Mandatory />} />

            {/* News */}
            <Route path="/news" element={<News />} />

            {/* Redirect Unknown Routes */}
            <Route path="*" element={<Navigate to="/" replace />} />

          </Route>
        </Routes>
      </Suspense>
    </Router>
  );
}

export default React.memo(App);
