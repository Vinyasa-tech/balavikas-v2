
import React, { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import Navbar from "./Navbar";

import { getLogo } from "@/services/logoApi";
import { API_BASE_URL } from "@/config/constants";
import { getMarquee } from "@/services/marqueeApi";

const Header: React.FC = () => {
  const trackRef = useRef<HTMLDivElement>(null);

  const [logoData, setLogoData] = useState<any>(null);
  const [marqueeList, setMarqueeList] = useState<any[]>([]);

  // ==========================================
  // FETCH LOGO
  // ==========================================

  const fetchLogo = async () => {
    try {
      const res = await getLogo();

      if (res.data && res.data.length > 0) {
        setLogoData(res.data[0]);
      }
    } catch (error) {
      console.log("Logo Loading Error:", error);
    }
  };

  // ==========================================
  // FETCH MARQUEE
  // ==========================================

  const fetchMarquee = async () => {
    try {
      const res = await getMarquee();

      setMarqueeList(
        Array.isArray(res.data) ? res.data : []
      );
    } catch (error) {
      console.log("Marquee Loading Error:", error);
    }
  };

  useEffect(() => {
    fetchLogo();
    fetchMarquee();
  }, []);

  // ==========================================
  // MARQUEE TEXT
  // ==========================================

  const marqueeText = marqueeList
    .map((item: any) => item.marquee_text?.trim())
    .filter(Boolean)
    .join(" | ");

  // ==========================================
  // RENDER
  // ==========================================

  return (
    <header className="sticky top-0 z-50 w-full bg-primary text-white">

      {/* ====================================== */}
      {/* TOP HEADER */}
      {/* ====================================== */}

      <div className="mx-auto w-full max-w-[1400px] px-3 sm:px-4">

        <div className="flex min-h-[88px] items-center justify-between gap-2 sm:min-h-[100px]">

          {/* SCHOOL LOGO AND DETAILS */}

          <Link
            to="/"
            className="flex min-w-0 flex-1 items-center justify-start gap-2 sm:gap-3"
          >

            {/* LOGO CIRCLE */}

            <div className="flex h-14 w-14 shrink-0 items-center justify-center overflow-hidden rounded-full bg-white sm:h-[72px] sm:w-[72px] md:h-20 md:w-20">

              <img
                src={
                  logoData?.logo_url
                    ? `${API_BASE_URL}/files/${encodeURIComponent(
                        logoData.logo_url
                      )}`
                    : "/placeholder-logo.png"
                }
                alt="Balavikasa School Logo"
                loading="eager"
                decoding="async"
                className="h-full w-full scale-105 object-contain object-center"
                onError={(e) => {
                  e.currentTarget.onerror = null;
                  e.currentTarget.src = "/placeholder-logo.png";
                }}
              />

            </div>

            {/* SCHOOL NAME */}

            <div className="min-w-0 flex-1 text-left">

              <span className="block truncate text-xs font-bold leading-tight sm:text-lg">
                {logoData?.school_name || "Balavikasa English Medium"}
              </span>

              <p className="truncate text-[10px] font-medium leading-tight text-yellow-300 sm:text-xs">
                {logoData?.location || "Vidyanagara, Peraje, Mani"}
              </p>

            </div>

          </Link>

          {/* NAVIGATION - MOBILE AND DESKTOP */}

          <div className="shrink-0">
            <Navbar />
          </div>

        </div>

      </div>

      {/* ====================================== */}
      {/* MARQUEE */}
      {/* ====================================== */}

      <div className="w-full overflow-hidden border-t border-gray-200 bg-white text-black">

        <div className="marquee-wrapper">

          <div
            ref={trackRef}
            className="marquee-track"
          >

            <div className="marquee-item">
              {marqueeText}
            </div>

            <div className="marquee-item">
              {marqueeText}
            </div>

          </div>

        </div>

      </div>

    </header>
  );
};

export default Header;
