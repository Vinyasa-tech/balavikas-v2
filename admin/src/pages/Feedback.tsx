
import { useEffect, useState } from "react";
import { MessageSquare } from "lucide-react";

import FeedbackDetails from "@/components/admin/feedback/FeedbackDetails";
import { getFeedbacks } from "@/services/feedbackApi";

const Feedback = () => {
  const [feedbacks, setFeedbacks] = useState([]);

  const fetchFeedbacks = async () => {
    try {
      const res = await getFeedbacks();
      setFeedbacks(res.data);
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    fetchFeedbacks();
  }, []);

  return (
    <div className="space-y-6 p-4 sm:p-6">

      {/* Feedback Header */}
      <div className="relative mb-6 overflow-hidden rounded-xl border border-[#00A0E3]/10 bg-gradient-to-r from-[#F0F8FF] via-[#EAF5FF] to-[#DCEEFF] shadow-sm">

        {/* Decorative background circles */}
        <div className="pointer-events-none absolute -right-10 -top-16 h-48 w-48 rounded-full bg-[#00A0E3]/5" />

        <div className="pointer-events-none absolute -bottom-20 right-24 h-44 w-44 rounded-full bg-[#00A0E3]/10" />

        {/* Decorative dots */}
        <div className="pointer-events-none absolute right-28 top-5 hidden grid-cols-4 gap-3 opacity-40 sm:grid">
          {Array.from({ length: 12 }).map((_, index) => (
            <span
              key={index}
              className="h-1.5 w-1.5 rounded-full bg-[#00A0E3]/40"
            />
          ))}
        </div>

     {/* Large subtle open-book decoration */}
<div className="pointer-events-none absolute -right-3 top-1/2 hidden -translate-y-1/2 sm:block">
  {/* Soft blue background circle */}
  <div className="absolute -right-5 -top-8 h-40 w-40 rounded-full bg-[#00A0E3]/[0.06]" />

  {/* Open book silhouette */}
  <div className="pointer-events-none absolute right-8 top-1/2 z-0 hidden -translate-y-1/2 sm:block">
  <svg
    viewBox="0 0 140 110"
    className="relative h-36 w-40 text-[#204B86] opacity-[0.09]"
    fill="currentColor"
    aria-hidden="true"
  >
    
    {/* Left page */}
    <path d="M8 22 C28 14 48 19 68 32 L68 91 C48 78 28 73 8 81 Z" />

    {/* Right page */}
    <path d="M72 32 C92 19 112 14 132 22 L132 81 C112 73 92 78 72 91 Z" />

    {/* Center spine */}
    <path d="M68 32 Q70 29 72 32 L72 91 Q70 88 68 91 Z" />

    {/* Bottom page edges */}
    <path d="M8 85 C30 78 49 83 68 96 C70 98 72 98 74 96 C93 83 112 78 132 85 L132 92 C110 85 91 91 72 104 L68 104 C49 91 30 85 8 92 Z" />
  </svg>

  {/* Decorative dots */}
  <div className="absolute right-5 top-0 grid grid-cols-4 gap-3 opacity-40">
    {Array.from({ length: 12 }).map((_, index) => (
      <span
        key={index}
        className="h-2 w-2 rounded-full bg-[#00A0E3]/50"
      />
    ))}
  </div>
</div>
</div>

        {/* Header content */}
        <div className="relative flex min-h-[132px] items-center gap-4 p-5 sm:p-6">

          {/* Left accent line */}
          <div className="absolute bottom-5 left-0 top-5 w-1.5 rounded-r-full bg-gradient-to-b from-[#00A0E3] to-[#204B86]" />

          {/* Icon */}
          <div className="ml-1 flex h-16 w-16 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-[#00A0E3] to-[#204B86] shadow-md shadow-[#204B86]/20">
            <MessageSquare className="h-8 w-8 text-white" />
          </div>

          {/* Header text */}
          <div className="min-w-0">
            <span className="mb-2 inline-flex rounded-full border border-[#00A0E3]/10 bg-[#D9EDFF] px-3 py-1 text-[11px] font-medium text-[#204B86] sm:text-xs">
              Admin Feedback Management
            </span>

           <h1 className="text-xl font-bold tracking-tight text-[#204B86] sm:text-2xl">
                   Student Feedback
            </h1>

            <p className="mt-1 text-sm text-slate-600">
              View and manage student feedback.
            </p>
          </div>

        </div>
      </div>

      {/* Feedback Details */}
      <FeedbackDetails feedbacks={feedbacks} />

    </div>
  );
};

export default Feedback;
