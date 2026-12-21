
import React, { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { Menu, ChevronDown } from "lucide-react";

import { Button } from "@/components/ui/button";

import {
  NavigationMenu,
  NavigationMenuItem,
  NavigationMenuList,
} from "@/components/ui/navigation-menu";

import {
  Sheet,
  SheetContent,
  SheetTrigger,
  SheetHeader,
  SheetTitle,
  SheetDescription,
} from "@/components/ui/sheet";

import { cn } from "@/lib/utils";

// =====================================================
// TYPES
// =====================================================

interface DropdownObject {
  label: string;
  key: string;
}

interface NavItem {
  name: string;
  path: string;
  dropdown?: (string | DropdownObject)[];
}

// =====================================================
// NAVBAR
// =====================================================

const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);

  const location = useLocation();

  // =====================================================
  // NAVIGATION ITEMS
  // =====================================================

  const navItems: NavItem[] = [
    {
      name: "Home",
      path: "/",
    },
  {
  name: "About",
  path: "/about",
  dropdown: [
    "About Us",
    "Achievements",
    "Faculties",
    "Managing Trustee",
  ],
},
    {
      name: "Admissions",
      path: "/admissions",
      dropdown: ["Application Form"],
    },
    {
      name: "Facility",
      path: "/campus#facilities",
    },
    {
  name: "Clubs",
  path: "/clubs",
},
    {
      name: "Mandatory Public Disclosure",
      path: "/mandatory",
    },
    {
      name: "News",
      path: "/news",
    },
    {
      name: "Contact",
      path: "/contact",
      dropdown: [
        "Contact Us",
        "Feedback",
      ],
    },
  ];

  // =====================================================
  // ACTIVE NAVIGATION
  // =====================================================

  const isActive = (item: NavItem) => {
    if (item.name === "Facility") {
      return (
        location.pathname === "/campus" &&
        location.hash === "#facilities"
      );
    }

    if (item.name === "Campus") {
      return (
        location.pathname === "/campus" &&
        location.hash !== "#facilities"
      );
    }

    if (item.path === "/") {
      return location.pathname === "/";
    }

    // Contact dropdown active for both Contact and Feedback
 if (item.name === "Contact") {
  return location.pathname === "/contact";
}

    return (
      location.pathname === item.path ||
      location.pathname.startsWith(item.path + "/")
    );
  };

  // =====================================================
  // DROPDOWN LINK PATH
  // =====================================================

  const getSubmenuPath = (
    itemName: string,
    sub: string | DropdownObject
  ): string => {
    if (typeof sub === "object") {
      return sub.key === "clubsPage" ? "/clubs" : "/campus";
    }

   if (itemName === "About") {
  if (sub === "About Us") return "/about";

  if (sub === "Achievements") {
    return "/about#achievements";
  }

  if (sub === "Faculties") {
    return "/about#governing-body";
  }

  if (sub === "Managing Trustee") {
    return "/about#managing-trustee";
  }

  return "/about";
}

    if (itemName === "Admissions") {
      if (sub === "Application Form") {
        return "/admissions/application-form";
      }
    }

    if (itemName === "Contact") {
      if (sub === "Contact Us") {
        return "/contact";
      }

     if (sub === "Feedback") {
  return "/contact#feedback";
}
    }

    return "/";
  };

  // =====================================================
  // CAMPUS SECTION SCROLL
  // =====================================================

  const handleCampusClick = (sub: string | DropdownObject) => {
    if (
      typeof sub === "object" &&
      sub.key !== "clubsPage"
    ) {
      setTimeout(() => {
        const element = document.querySelector(
          `[data-section="${sub.key}"]`
        ) as HTMLElement | null;

        if (element) {
          const top =
            element.getBoundingClientRect().top +
            window.scrollY -
            172;

          window.scrollTo({
            top,
            behavior: "smooth",
          });
        }
      }, 100);
    }
  };

  // =====================================================
  // RENDER
  // =====================================================

  return (
    <>
      {/* ================================================= */}
      {/* DESKTOP NAVBAR */}
      {/* ================================================= */}

      <div className="hidden items-center space-x-3 lg:flex">
        <NavigationMenu>
          <NavigationMenuList>
            {navItems.map((item) => (
              <NavigationMenuItem
                key={item.name}
                className="relative"
                onMouseEnter={() =>
                  setActiveDropdown(item.name)
                }
                onMouseLeave={() =>
                  setActiveDropdown(null)
                }
              >
                {/* Main Navigation */}

                <div
                  className={cn(
                    "flex cursor-pointer items-center gap-1 rounded-md px-2.5 py-2 text-sm font-medium text-white transition-colors hover:text-[#00A0E3]",
                    isActive(item) && "text-[#00A0E3]"
                  )}
                >
                  <Link to={item.path}>
                    {item.name}
                  </Link>

                  {item.dropdown && (
                    <ChevronDown className="h-4 w-4" />
                  )}
                </div>

                {/* Dropdown */}

                {item.dropdown &&
                  activeDropdown === item.name && (
                    <div className="absolute left-0 top-full z-50 min-w-[220px] overflow-hidden rounded-lg border border-blue-100 bg-white shadow-xl">
                      {item.dropdown.map((sub, index) => {
                        const label =
                          typeof sub === "object"
                            ? sub.label
                            : sub;

                        const to = getSubmenuPath(
                          item.name,
                          sub
                        );

                        return (
                          <Link
                            key={index}
                            to={to}
                            onClick={() => {
                              setActiveDropdown(null);
                              handleCampusClick(sub);
                            }}
                            className="block border-b border-gray-100 px-4 py-3 text-sm text-gray-700 transition-colors last:border-0 hover:bg-[#EAF4FF] hover:text-[#204B86]"
                          >
                            {label}
                          </Link>
                        );
                      })}
                    </div>
                  )}
              </NavigationMenuItem>
            ))}
          </NavigationMenuList>
        </NavigationMenu>

        {/* APPLY NOW */}

        <Button
          asChild
          className="ml-2 bg-[#00A0E3] text-white hover:bg-[#008BC7]"
        >
          <Link to="/admissions/application-form">
            Apply Now
          </Link>
        </Button>
      </div>

      {/* ================================================= */}
      {/* MOBILE NAVBAR */}
      {/* ================================================= */}

      <Sheet
        open={isOpen}
        onOpenChange={setIsOpen}
      >
        <SheetTrigger asChild className="lg:hidden">
          <Button
            variant="ghost"
            size="icon"
            className="text-white hover:bg-white/10"
          >
            <Menu className="h-6 w-6" />
          </Button>
        </SheetTrigger>
<SheetContent
  side="right"
  className="
    z-[100]
    w-[85vw]
    max-w-[340px]
    overflow-y-auto
    border-l border-blue-100
    bg-white
    p-5
    text-gray-900
    [&>button]:absolute
    [&>button]:right-4
    [&>button]:top-4
    [&>button]:rounded-full
    [&>button]:bg-transparent
    [&>button]:p-2
    [&>button]:text-gray-700
    [&>button]:opacity-100
    [&>button]:shadow-none
    [&>button]:hover:bg-gray-100
    [&>button]:focus:ring-2
    [&>button]:focus:ring-[#00A0E3]
    [&>button>svg]:h-5
    [&>button>svg]:w-5
  "
>
          <SheetHeader className="sr-only">
            <SheetTitle>
              Navigation Menu
            </SheetTitle>

            <SheetDescription>
              School website navigation
            </SheetDescription>
          </SheetHeader>

          {/* Mobile Header */}

          <div className="mb-5 border-b border-blue-100 pb-4">
            <h2 className="text-lg font-bold text-[#204B86]">
             Balavikas English Medium School
            </h2>

            <p className="mt-1 text-xs text-gray-500">
              Explore our school website
            </p>
          </div>

          {/* Mobile Navigation Items */}

          <div className="flex flex-col gap-1">
            {navItems.map((item) => (
              <div
                key={item.name}
                className="border-b border-gray-100 pb-2"
              >
                {/* Main Item */}

                {item.dropdown ? (
                  <button
                    type="button"
                    onClick={() =>
                      setActiveDropdown(
                        activeDropdown === item.name
                          ? null
                          : item.name
                      )
                    }
                    className={cn(
                      "flex w-full items-center justify-between py-3 text-left text-sm font-semibold text-gray-800 transition-colors hover:text-[#00A0E3]",
                      isActive(item) && "text-[#204B86]"
                    )}
                  >
                    {item.name}

                    <ChevronDown
                      className={cn(
                        "h-4 w-4 transition-transform",
                        activeDropdown === item.name &&
                          "rotate-180"
                      )}
                    />
                  </button>
                ) : (
                  <Link
                    to={item.path}
                    onClick={() => setIsOpen(false)}
                    className={cn(
                      "block py-3 text-sm font-semibold text-gray-800 transition-colors hover:text-[#00A0E3]",
                      isActive(item) && "text-[#204B86]"
                    )}
                  >
                    {item.name}
                  </Link>
                )}

                {/* Mobile Dropdown */}

                {item.dropdown &&
                  activeDropdown === item.name && (
                    <div className="ml-3 mt-1 flex flex-col gap-1 border-l-2 border-[#00A0E3] pl-3">
                      {item.dropdown.map((sub, index) => {
                        const label =
                          typeof sub === "object"
                            ? sub.label
                            : sub;

                        const to = getSubmenuPath(
                          item.name,
                          sub
                        );

                        return (
                          <Link
                            key={index}
                            to={to}
                            onClick={() => {
                              setIsOpen(false);
                              setActiveDropdown(null);
                              handleCampusClick(sub);
                            }}
                            className="py-2 text-sm text-gray-600 transition-colors hover:text-[#204B86]"
                          >
                            {label}
                          </Link>
                        );
                      })}
                    </div>
                  )}
              </div>
            ))}

            {/* MOBILE APPLY NOW */}

            <Button
              asChild
              className="mt-4 w-full bg-[#00A0E3] text-white hover:bg-[#008BC7]"
            >
              <Link
                to="/admissions/application-form"
                onClick={() => setIsOpen(false)}
              >
                Apply Now
              </Link>
            </Button>
          </div>
        </SheetContent>
      </Sheet>
    </>
  );
};

export default Navbar;
