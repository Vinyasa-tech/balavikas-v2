
import React, { useEffect, useState } from "react";
import {
  Quote,
  ChevronDown,
  ChevronUp,
} from "lucide-react";

import { getTrustees } from "@/services/trusteeApi";
import { API_BASE_URL } from "@/config/constants";

// ================= TYPES =================

interface Trustee {
  id: number;
  trustees_name: string;
  trustees_designation: string;
  trustees_photo: string;
  trustees_message: string;
}

// ================= IMAGE URL =================

const getImageUrl = (image: string) => {
  if (!image) return "/placeholder-image.jpg";

  if (
    image.startsWith("http://") ||
    image.startsWith("https://")
  ) {
    return image;
  }

  return `${API_BASE_URL}/files/${encodeURIComponent(image)}`;
};

// ================= TRUSTEE CARD =================

const TrusteeCard: React.FC<{ trustee: Trustee }> = ({
  trustee,
}) => {
  const [expanded, setExpanded] = useState(false);

  const message = trustee.trustees_message || "";

  // First 6 lines preview
  const previewLength = 500;

  const firstPart =
    message.length > previewLength
      ? message.slice(0, previewLength).replace(/\s+\S*$/, "")
      : message;

  const remainingPart =
    message.length > firstPart.length
      ? message.slice(firstPart.length).trim()
      : "";

  return (
    <div className="relative w-full overflow-hidden rounded-2xl border border-[#D7EAFB] bg-gradient-to-br from-white via-[#F8FBFF] to-[#EAF5FF] p-5 shadow-[0_8px_25px_rgba(32,75,134,0.10)] sm:p-7 md:p-8">

      {/* DECORATIVE QUOTE */}

      <Quote className="pointer-events-none absolute right-5 top-3 h-10 w-10 fill-[#00A0E3]/10 text-[#00A0E3]/20 sm:right-8 sm:top-5 sm:h-14 sm:w-14" />

      {/* IMAGE + TRUSTEE DETAILS */}

      <div className="grid grid-cols-1 items-start gap-5 md:grid-cols-[34%_66%] md:gap-4">

        {/* TRUSTEE IMAGE */}

        <div className="relative mx-auto w-full max-w-[180px] sm:max-w-[210px] md:mt-2 md:max-w-[250px]">

          <div className="relative aspect-square w-full">

            <div className="absolute inset-0 scale-105 rounded-full border-2 border-[#00A0E3]/40" />

            <div className="relative h-full w-full overflow-hidden rounded-full border-[6px] border-white bg-[#EAF5FF] shadow-[0_8px_25px_rgba(32,75,134,0.20)]">

              <img
                src={getImageUrl(trustee.trustees_photo)}
                alt={trustee.trustees_name}
                onError={(e) => {
                  e.currentTarget.src = "/placeholder-image.jpg";
                }}
                className="h-full w-full object-cover object-center"
              />

            </div>

            <div className="absolute -bottom-2 right-5 h-8 w-8 rounded-full border-4 border-white bg-[#00A0E3] shadow-md" />

          </div>

        </div>

        {/* TRUSTEE DETAILS */}

        <div className="min-w-0 text-center md:pl-5 md:text-left">

          {/* DESIGNATION */}

          <div className="mx-auto mb-3 w-fit max-w-full rounded-full border border-[#00A0E3]/20 bg-[#EAF5FF] px-5 py-1.5 md:mx-0">

            <span className="break-words text-xs font-bold tracking-wide text-[#204B86] sm:text-sm">
              {trustee.trustees_designation}
            </span>

          </div>

          {/* NAME */}

          <h2 className="break-words text-2xl font-extrabold leading-tight text-[#204B86] sm:text-3xl md:text-4xl">
            {trustee.trustees_name}
          </h2>

          {/* FIRST 6 LINES */}

          <div className="mt-4 flex items-start gap-2 text-left sm:gap-3">

            <Quote className="mt-1 h-7 w-7 shrink-0 text-[#00A0E3] sm:h-8 sm:w-8" />

            <div className="min-w-0 flex-1">

              <p className="line-clamp-6 text-justify text-sm leading-7 text-slate-600 sm:text-[15px]">
                {firstPart}
              </p>

              {/* READ MORE / READ LESS */}

              {remainingPart && (
                <button
                  type="button"
                  onClick={() => setExpanded((prev) => !prev)}
                  className="mt-3 inline-flex items-center gap-1.5 rounded-full bg-[#204B86] px-4 py-2 text-sm font-bold text-white transition-all duration-300 hover:bg-[#00A0E3]"
                >
                  {expanded ? "Read Less" : "Read More"}

                  {expanded ? (
                    <ChevronUp size={17} />
                  ) : (
                    <ChevronDown size={17} />
                  )}
                </button>
              )}

            </div>

          </div>

        </div>

      </div>

      {/* REMAINING MESSAGE - FULL WIDTH BELOW IMAGE */}

      {expanded && remainingPart && (
        <div className="relative z-10 mt-6 w-full px-1 sm:px-2">

          <p className="text-justify text-sm leading-7 text-slate-600 sm:text-[15px] sm:leading-8">
            {remainingPart}
          </p>

        </div>
      )}

      {/* BOTTOM ACCENT */}

      <div className="pointer-events-none absolute -bottom-12 -right-10 h-24 w-56 rotate-[-12deg] rounded-tl-full bg-gradient-to-r from-[#204B86] to-[#00A0E3] opacity-10" />

    </div>
  );
};

// ================= MANAGING TRUSTEES =================

const ManagingTrustee: React.FC = () => {
  const [trustees, setTrustees] = useState<Trustee[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // ================= FETCH TRUSTEES =================

  useEffect(() => {
    const fetchTrustees = async () => {
      try {
        setLoading(true);
        setError("");

        const response = await getTrustees();

        const records = Array.isArray(response)
          ? response
          : Array.isArray(response?.data)
          ? response.data
          : [];

        setTrustees(records);

      } catch (err) {
        console.error("Error fetching trustees:", err);
        setError("Unable to load trustee information.");

      } finally {
        setLoading(false);
      }
    };

    fetchTrustees();
  }, []);

  // ================= LOADING =================

  if (loading) {
    return (
      <section className="w-full bg-[#F5F9FF] px-3 py-10 sm:px-5 md:px-8">
        <div className="mx-auto max-w-6xl text-center">
          <p className="text-sm font-medium text-[#204B86]">
            Loading trustee information...
          </p>
        </div>
      </section>
    );
  }

  // ================= ERROR =================

  if (error) {
    return (
      <section className="w-full bg-[#F5F9FF] px-3 py-10 sm:px-5 md:px-8">
        <div className="mx-auto max-w-6xl text-center">
          <p className="text-sm text-red-500">
            {error}
          </p>
        </div>
      </section>
    );
  }

  // ================= EMPTY =================

  if (trustees.length === 0) {
    return (
      <section className="w-full bg-[#F5F9FF] px-3 py-10 sm:px-5 md:px-8">
        <div className="mx-auto max-w-6xl text-center">
          <p className="text-sm text-slate-500">
            No trustee information available.
          </p>
        </div>
      </section>
    );
  }

  // ================= UI =================

  return (
    <section className="w-full bg-[#F5F9FF] px-3 pb-6 pt-2 font-sans sm:px-5 sm:pt-3 md:px-8 md:pb-8">

      <div className="mx-auto flex w-full max-w-6xl flex-col gap-6">

        {trustees.map((trustee) => (
          <TrusteeCard
            key={trustee.id}
            trustee={trustee}
          />
        ))}

      </div>

    </section>
  );
};

export default ManagingTrustee;
