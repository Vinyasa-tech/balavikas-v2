import React, { useState } from "react";
import { NavLink } from "react-router-dom";

import {
  LayoutDashboard,
  FileText,
  BookOpen,
  Image,
  ChevronDown,
  ChevronRight,
  Trophy,
  Newspaper,
  MessageSquare,
  Shapes,
  Quote,
  Clapperboard,
  ClipboardList,
  Building2,
} from "lucide-react";

import type { LucideIcon } from "lucide-react";

interface AdminSidebarProps {
  onClose?: () => void;
}

interface MenuItem {
  label: string;
  path: string;
  icon: LucideIcon;
}

interface DropdownItem {
  label: string;
  icon: LucideIcon;
  links: {
    label: string;
    path: string;
  }[];
}

const menuItems: MenuItem[] = [
  {
    icon: LayoutDashboard,
    label: "Dashboard",
    path: "/dashboard",
  },
  {
    icon: FileText,
    label: "Admissions",
    path: "/admissions",
  },
  {
    icon: MessageSquare,
    label: "Feedback",
    path: "/feedback",
  },
  {
    icon: BookOpen,
    label: "Class",
    path: "/class",
  },
  {
    icon: Trophy,
    label: "Achievements",
    path: "/achievements",
  },
  {
    icon: Quote,
    label: "Testimonials",
    path: "/testimonials",
  },
];

const dropdownItems: DropdownItem[] = [
  {
    label: "About",
    icon: Image,
    links: [
      {
        label: "Home About",
        path: "/home-about",
      },
      {
        label: "About Us Page",
        path: "/about",
      },
    ],
  },
  {
    label: "Video & Slider",
    icon: Clapperboard,
    links: [
      {
        label: "Video Section",
        path: "/video-section",
      },
      {
        label: "Slider Section",
        path: "/slider-section",
      },
    ],
  },
  {
    label: "News",
    icon: Newspaper,
    links: [
      {
        label: "News Category",
        path: "/news-category",
      },
      {
        label: "News Form",
        path: "/news-form",
      },
    ],
  },
  {
    label: "Clubs",
    icon: Shapes,
    links: [
      {
        label: "Clubs Category",
        path: "/clubs-category",
      },
      {
        label: "Clubs Form",
        path: "/clubs",
      },
    ],
  },
  {
    label: "Logo Settings",
    icon: Image,
    links: [
      {
        label: "Logo Details",
        path: "/logo-settings",
      },
      {
        label: "Marquee Settings",
        path: "/marquee-settings",
      },
      {
        label: "Carousel Settings",
        path: "/carousel-settings",
      },
    ],
  },
  {
    label: "Gallery",
    icon: Image,
    links: [
      {
        label: "Gallery Category",
        path: "/gallery-category",
      },
      {
        label: "Gallery Images",
        path: "/gallery-image",
      },
    ],
  },
{
  label: "Governing Body",
  icon: Building2,
  links: [
    {
      label: "Governing Body Form",
      path: "/governing-body",
    },
    {
      label: "Department",
      path: "/governing-body-department",
    },
    {
      label: "Faculty Member",
      path: "/faculty-member",
    },
    {
      label: "Managing Trustee",
      path: "/trustee",
    },
  ],
},
  {
    label: "Mandatory Public Disclosure",
    icon: ClipboardList,
    links: [
      {
        label: "General Info",
        path: "/general-info",
      },
      {
        label: "Documents & Information",
        path: "/documents-information",
      },
      {
        label: "Result & Academics",
        path: "/result-academics",
      },
      {
        label: "Year Result of Board Examination",
        path: "/year-result",
      },
    ],
  },
];

const AdminSidebar: React.FC<AdminSidebarProps> = ({ onClose }) => {
  const [openMenu, setOpenMenu] = useState<string | null>(null);

const linkClass = ({ isActive }: { isActive: boolean }) =>
  `flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm transition-colors duration-200 ${
    isActive
      ? "bg-[#102A4C] font-medium text-white"
      : "text-white hover:bg-[#204B86] hover:text-white"
  }`;

const subLinkClass = ({ isActive }: { isActive: boolean }) =>
  `block rounded-lg px-3 py-2 text-sm transition-colors duration-200 ${
    isActive
      ? "bg-[#102A4C] font-medium text-white"
      : "text-white hover:bg-[#204B86] hover:text-white"
  }`;
  return (
    <aside className="flex h-full w-full flex-col overflow-hidden bg-gradient-to-r from-[#00A0E3] to-[#204B86] text-gray-900 dark:text-gray-100">

      {/* Header */}
      <div className="flex h-14 shrink-0 items-center justify-between border-b px-4 sm:h-16">
        <h1 className="truncate text-lg font-bold text-gray-900 dark:text-white sm:text-xl">
          Admin
        </h1>

        {onClose && (
          <button
            type="button"
            onClick={onClose}
            className="rounded-md p-1 text-gray-500 transition hover:bg-gray-100 hover:text-black md:hidden"
          >
            ✕
          </button>
        )}
      </div>

      {/* Navigation */}
      <nav className="flex-1 overflow-y-auto overflow-x-hidden p-3 sm:p-4">
        <div className="space-y-1">

          {/* Main Menu */}
          {menuItems.map((item) => {
            const Icon = item.icon;

            return (
              <NavLink
                key={item.path}
                to={item.path}
                onClick={onClose}
                className={linkClass}
              >
                <Icon className="h-5 w-5 shrink-0" />
                <span>{item.label}</span>
              </NavLink>
            );
          })}

          {/* Dropdown Menus */}
          {dropdownItems.map((item) => {
            const Icon = item.icon;
            const isOpen = openMenu === item.label;

            return (
              <div key={item.label}>

                
{/* Dropdown Header */}
<button
  type="button"
  onClick={() => setOpenMenu(isOpen ? null : item.label)}
  className="flex w-full items-center gap-2 rounded-lg px-3 py-2.5 text-left text-sm text-white transition-colors duration-200 hover:bg-[#204B86]"
>
  <div className="flex min-w-0 flex-1 items-center gap-3">
    <Icon className="h-5 w-5 shrink-0 text-white" />

    <span className="min-w-0 flex-1 text-left leading-5 text-white">
      {item.label}
    </span>
  </div>

  {isOpen ? (
    <ChevronDown className="h-4 w-4 shrink-0 text-white" />
  ) : (
    <ChevronRight className="h-4 w-4 shrink-0 text-white" />
  )}
</button>

                {/* Dropdown Links */}
                {isOpen && (
                  <div className="ml-8 mt-1 space-y-1">
                    {item.links.map((link) => (
                      <NavLink
                        key={link.path}
                        to={link.path}
                        onClick={onClose}
                        className={subLinkClass}
                      >
                        {link.label}
                      </NavLink>
                    ))}
                  </div>
                )}
              </div>
            );
          })}

        </div>
      </nav>
    </aside>
  );
};

export default AdminSidebar;