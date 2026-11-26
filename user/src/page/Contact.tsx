
import { useEffect } from "react";
import { useLocation } from "react-router-dom";

import ContactInfo from "@/components/contact/ContactInfo";
import ContactForm from "@/components/contact/ContactForm";
import GoogleMap from "@/components/contact/GoogleMap";
import FeedbackPage from "@/components/about/Feedback";

import {
  GraduationCap,
  Users,
  FileText,
  HeartHandshake,
} from "lucide-react";

const Contact = () => {
  const location = useLocation();

  const isFeedback = location.hash === "#feedback";

  useEffect(() => {
    window.scrollTo({
      top: 0,
      left: 0,
      behavior: "smooth",
    });
  }, [location.hash]);

  // Show Feedback Page
  if (isFeedback) {
    return <FeedbackPage />;
  }

  // Show Contact Page
  return (
    <div className="min-h-screen bg-[#F4F8FC] text-slate-800">

      {/* Hero Banner */}
      <section
        className="relative isolate overflow-hidden bg-blue-800 bg-cover bg-center bg-no-repeat py-12 sm:py-14 md:py-16"
        style={{
          backgroundImage:
            "linear-gradient(90deg, rgba(5,39,75,0.88) 0%, rgba(5,39,75,0.60) 50%, rgba(5,39,75,0.20) 100%), url('/school.webp')",
          backgroundPosition: "center 45%",
          backgroundSize: "cover",
        }}
      >
        <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
          <p className="mb-3 text-xs text-blue-100">
            Home <span className="mx-2">&gt;</span> Contact Us
          </p>

          <h1 className="text-3xl font-bold tracking-tight text-white sm:text-4xl md:text-5xl">
            Contact Us
          </h1>

          <p className="mt-2 max-w-lg text-sm leading-6 text-blue-50 sm:text-base">
            We're here to help! Get in touch with us for any queries,
            suggestions or further information.
          </p>
        </div>
      </section>

      <main className="mx-auto max-w-7xl px-4 py-5 sm:px-6 lg:px-8">

        {/* Contact Information Cards */}
        <ContactInfo />

        {/* Form and Map */}
        <section className="mt-3 grid grid-cols-1 items-stretch gap-3 lg:grid-cols-2">
          <ContactForm />
          <GoogleMap />
        </section>

        {/* Department Information */}
        <section className="mt-8 grid grid-cols-2 gap-3 rounded-xl border border-blue-100 bg-white p-4 shadow-sm md:grid-cols-4 md:divide-x md:divide-blue-100">
          {[
            {
              title: "Admissions",
              email: "Join our school",
              Icon: GraduationCap,
            },
            {
              title: "General Enquiries",
              email: "bvemsmani@gmail.com",
              Icon: Users,
            },
            {
              title: "School Office",
              email: "Office timings, enquiries.",
              Icon: FileText,
            },
            {
              title: "Parent & Student Support",
              email: "Parent enquiries, student assistance.",
              Icon: HeartHandshake,
            },
          ].map(({ title, email, Icon }) => (
            <div
              key={title}
              className="flex items-center gap-3 px-1 py-2 md:px-4"
            >
              <Icon className="h-7 w-7 shrink-0 text-[#204B86]" />

              <div className="min-w-0">
                <h3 className="text-xs font-bold text-[#204B86] sm:text-sm">
                  {title}
                </h3>

                <p className="mt-1 break-words text-[10px] text-slate-500 sm:text-xs">
                  {email}
                </p>
              </div>
            </div>
          ))}
        </section>
      </main>
    </div>
  );
};

export default Contact;
