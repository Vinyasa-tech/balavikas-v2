import React, {useEffect,useRef,useState,} from "react";
import { Link } from "react-router-dom";
import Navbar from "./Navbar";

import { getLogo,} from "@/services/logoApi";
import { API_BASE_URL } from "@/config/constants";
import {
  getMarquee,
} from "@/services/marqueeApi";

// interface NavbarProps {
//   onAboutClick: () => void;

// }
const Header: React.FC = () => {


  const trackRef =
    useRef<HTMLDivElement>(null);

  const [logoData, setLogoData] =
    useState<any>(null);

  const [marqueeList, setMarqueeList] =
    useState<any[]>([]);

  

  const fetchLogo = async () => {
    try {
      const res =
        await getLogo();

      if (
        res.data &&
        res.data.length > 0
      ) {
        setLogoData(
          res.data[0]
        );
      }
    } catch (error) {
      console.log(error);
    }
  };

  const fetchMarquee = async () => {
    try {
      const res =
        await getMarquee();

      setMarqueeList(
        res.data
      );
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    fetchLogo();
    fetchMarquee();
  }, []);

const marqueeText = marqueeList
  .map((item: any) => item.marquee_text?.trim())
  .filter(Boolean)
  .join(" | ");

  return (
  <header className="sticky top-0 z-50 w-full bg-primary text-white">
          {/* Top Header */}
    <div className="w-full max-w-[1400px] mx-auto px-2 sm:px-3">
        <div className="flex h-25 items-center justify-between">
          {/* Logo */}
         
{/* School Logo */}

{/* School Logo */}
<Link
  to="/"
  className="flex items-center justify-center sm:justify-start gap-3 w-full sm:w-auto shrink-0"
>
  {/* White Circle */}
  <div className="flex h-16 w-16 sm:h-[72px] sm:w-[72px] md:h-20 md:w-20 shrink-0 items-center justify-center overflow-hidden rounded-full bg-white">

    {/* Centered Logo */}
    <img
      src={
        logoData?.logo_url
          ? `${API_BASE_URL}/files/${encodeURIComponent(
              logoData.logo_url
            )}`
          : "/placeholder-logo.png"
      }
      alt="Balavikas School Logo"
      loading="eager"
      decoding="async"
      className="block h-full w-full object-contain object-center translate-x-[2px] translate-y-[2px] scale-105"
          onError={(e) => {
        e.currentTarget.onerror = null;
        e.currentTarget.src = "/placeholder-logo.png";
      }}
    />

  </div>

  <div className="text-left min-w-0">
    <span className="font-bold text-sm sm:text-lg leading-tight block">
      {logoData?.school_name || ""}
    </span>

    <p className="text-xs text-yellow-300 font-medium">
      {logoData?.location || ""}
    </p>
  </div>
</Link>



          {/* Navigation */}
          <Navbar />
        </div>
      </div>


  {/* Marquee */}
      <div className="w-full bg-white text-black border-t border-gray-200 overflow-hidden">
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