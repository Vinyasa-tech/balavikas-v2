
import {
  Building2,
  Users,
  GraduationCap,
  UserRound,
  FileText,
  FileSpreadsheet,
  MapPinned,
  ArrowRight,
  FileDown,
} from "lucide-react";
import React, { useEffect,  useState } from "react";
import { getGeneralInfo } from "@/services/generalInfoApi";
interface DisclosureItem {
  slNo: string;
  particular: string;
  action: string;
  url?: string;
  type?: "pdf" | "details" | "map" | "excel";
}

interface DisclosureSection {
  id: number;
  title: string;
  icon: any;
  color: string;
  items: DisclosureItem[];
}

interface GeneralInfoData {
  school_name: string;
  affiliation_number: string;
  school_code: string;
  address: string;
  principal_name: string;
  principal_qualification: string;
  email: string;
  landline: string | null;
  mobile: string;
}
const disclosureSections: DisclosureSection[] = [
  {
    id: 1,
    title: "GENERAL INFORMATION",
    icon: Building2,
    color: "blue",
    items: [
      { slNo: "1.1", particular: "Name of the School", action: "View Document", type: "pdf" },
      { slNo: "1.2", particular: "Affiliation No. (CBSE)", action: "View Document", type: "pdf" },
      { slNo: "1.3", particular: "School Code", action: "View Document", type: "pdf" },
      { slNo: "1.4", particular: "Complete Address with Pin Code", action: "View Document", type: "pdf" },
      { slNo: "1.5", particular: "Contact Details (Landline / Mobile / Email)", action: "View Details", type: "details" },
      { slNo: "1.6", particular: "Location Map", action: "View Map", type: "map" },
    ],
  },
  {
    id: 2,
    title: "MANAGEMENT INFORMATION",
    icon: Users,
    color: "orange",
    items: [
      { slNo: "2.1", particular: "Name of the Management / Trust / Society", action: "View Document", type: "pdf" },
      { slNo: "2.2", particular: "Members of the Management Committee", action: "View Document", type: "pdf" },
      { slNo: "2.3", particular: "Their Responsibilities", action: "View Document", type: "pdf" },
    ],
  },
  {
    id: 3,
    title: "ACADEMIC INFORMATION",
    icon: GraduationCap,
    color: "blue",
    items: [
      { slNo: "3.1", particular: "Curriculum followed", action: "View Document", type: "pdf" },
      { slNo: "3.2", particular: "Academic Calendar", action: "View Document", type: "pdf" },
      { slNo: "3.3", particular: "Classes at the Pre-Primary / Primary / Middle / Secondary level", action: "View Details", type: "details" },
      { slNo: "3.4", particular: "Medium of Instruction", action: "View Details", type: "details" },
      { slNo: "3.5", particular: "Academic session period", action: "View Details", type: "details" },
    ],
  },
  {
    id: 4,
    title: "FACULTY INFORMATION",
    icon: UserRound,
    color: "green",
    items: [
      { slNo: "4.1", particular: "Details of Teaching Staff", action: "Download (Excel)", type: "excel" },
      { slNo: "4.2", particular: "Details of Non-Teaching Staff", action: "Download (Excel)", type: "excel" },
    ],
  },
];

const getActionIcon = (type?: string) => {
  switch (type) {
    case "excel":
      return <FileSpreadsheet size={15} className="text-green-600" />;
    case "map":
      return <MapPinned size={15} className="text-green-600" />;
    case "details":
      return <FileText size={15} className="text-[#00A0E3]" />;
    default:
      return <FileDown size={15} className="text-red-500" />;
  }
};


export default function MandatoryPublicDisclosure() {
  const [generalInfo, setGeneralInfo] =
    useState<GeneralInfoData | null>(null);

  const [isLoading, setIsLoading] = useState(true);
  const [errorMessage, setErrorMessage] = useState("");

  // FETCH GENERAL INFORMATION
  useEffect(() => {
    const fetchGeneralInfo = async () => {
      try {
        setIsLoading(true);

        const response = await getGeneralInfo();

        if (response.data.success && response.data.data) {
          setGeneralInfo(response.data.data);
        } else {
          setGeneralInfo(null);
        }
      } catch (error) {
        console.error("General Information Error:", error);
        setErrorMessage("Unable to load general information.");
      } finally {
        setIsLoading(false);
      }
    };

    fetchGeneralInfo();
  }, []);

  // GENERAL INFORMATION TABLE ROWS
  const generalInfoRows = [
    {
      slNo: "1",
      information: "Name of the School",
      details: generalInfo?.school_name,
    },
    {
      slNo: "2",
      information: "Affiliation Number",
      details: generalInfo?.affiliation_number,
    },
    {
      slNo: "3",
      information: "School Code",
      details: generalInfo?.school_code,
    },
    {
      slNo: "4",
      information: "Complete Address",
      details: generalInfo?.address,
    },
    {
      slNo: "5",
      information: "Principal Name & Qualification",
      details: [
        generalInfo?.principal_name,
        generalInfo?.principal_qualification,
      ]
        .filter(Boolean)
        .join(" "),
    },
    {
      slNo: "6",
      information: "School Email ID",
      details: generalInfo?.email,
    },
    {
      slNo: "7",
      information: "Contact Details (Landline/Mobile)",
      details: [
        generalInfo?.landline,
        generalInfo?.mobile,
      ]
        .filter(Boolean)
        .join(" / "),
    },
  ];

  return (
    <section className="relative min-h-screen overflow-hidden bg-gradient-to-b from-[#EAF4FF] via-white to-[#F5FAFF] px-3 py-5 sm:px-5 sm:py-8">

      <div className="mx-auto max-w-[1500px]">

        {/* Main Disclosure Card */}
        <div className="overflow-hidden rounded-2xl border border-blue-100 bg-white shadow-[0_8px_30px_rgba(32,75,134,0.10)]">

          {/* Header Banner */}
          <div className="relative overflow-hidden bg-[#EAF4FF] px-5 py-8 sm:px-9 sm:py-10">

            <img
              src="/images/school-building.jpg"
              alt="School Building"
              className="absolute inset-0 h-full w-full object-cover object-center"
            />

            <div className="absolute inset-0 bg-gradient-to-r from-white via-white/95 to-white/40" />

            <div className="pointer-events-none absolute -right-10 -top-20 h-64 w-64 rounded-full bg-[#00A0E3]/10 blur-3xl" />

            <div className="relative z-10 max-w-3xl">

              <div className="mb-2 flex items-center gap-3">
                <span className="h-[3px] w-8 rounded-full bg-[#00A0E3]" />

                <span className="text-[10px] font-bold uppercase tracking-[2px] text-[#204B86] sm:text-xs">
                  Mandatory Public Disclosure
                </span>
              </div>

              <h1 className="text-2xl font-extrabold leading-tight text-[#204B86] sm:text-4xl md:text-5xl">
                Mandatory{" "}
                <span className="text-[#00A0E3]">
                  Public Disclosure
                </span>
              </h1>

              <p className="mt-3 max-w-2xl text-xs leading-5 text-slate-600 sm:text-sm sm:leading-6">
                In compliance with the guidelines of the Central Board of
                Secondary Education (CBSE), the following information is
                provided for public disclosure.
              </p>

            </div>
          </div>

          {/* Disclosure Table */}
          <div className="overflow-x-auto px-3 pb-4 sm:px-5 sm:pb-6">

            <table className="w-full min-w-[750px] table-fixed border-collapse text-left">
  <colgroup>
  <col className="w-[12%]" />
  <col className="w-[66%]" />
  <col className="w-[22%]" />
</colgroup>

      <thead>
  <tr className="bg-gradient-to-r from-[#102F68] to-[#204B86] text-white">
    <th className="px-5 py-4 text-left text-sm font-bold">
      #
    </th>

    <th className="px-5 py-4 text-left text-sm font-bold">
      Information
    </th>

    <th className="px-5 py-4 text-left text-sm font-bold">
      Details
    </th>
  </tr>
</thead>

              <tbody>

                {disclosureSections.map((section) => {
                  const Icon = section.icon;

                  return (
                    <React.Fragment key={section.id}>

                      {/* Section Heading */}
                      <tr>
                        <td
                          colSpan={3}
                          className={`px-4 py-2 ${
                            section.color === "orange"
                              ? "bg-orange-50"
                              : section.color === "green"
                              ? "bg-emerald-50"
                              : "bg-[#EAF4FF]"
                          }`}
                        >
                          <div className="flex items-center gap-3">

                            <Icon
                              size={19}
                              className={
                                section.color === "orange"
                                  ? "text-orange-500"
                                  : section.color === "green"
                                  ? "text-emerald-600"
                                  : "text-[#204B86]"
                              }
                            />

                            <span className="text-xs font-extrabold text-[#204B86] sm:text-sm">
                              {section.id}. {section.title}
                            </span>

                          </div>
                        </td>
                      </tr>

                      {/* GENERAL INFORMATION - DATABASE DATA */}
                      {section.id === 1 ? (

                        isLoading ? (

                          <tr>
                            <td
                              colSpan={3}
                              className="px-4 py-8 text-center text-sm text-slate-500"
                            >
                              Loading general information...
                            </td>
                          </tr>

                        ) : errorMessage ? (

                          <tr>
                            <td
                              colSpan={3}
                              className="px-4 py-8 text-center text-sm text-red-600"
                            >
                              {errorMessage}
                            </td>
                          </tr>

                        ) : generalInfo ? (

                          generalInfoRows.map((item) => (

                          <tr
  key={item.slNo}
  className="border-b border-gray-300 even:bg-[#F5F5F5] hover:bg-[#F0F8FF]"
>
  <td className="px-5 py-4 text-sm text-black">
    {item.slNo}
  </td>

  <td className="px-5 py-4 text-sm font-medium text-[#C62828]">
    {item.information}
  </td>

  <td className="px-5 py-4 text-sm font-medium text-black">
    {item.details || "-"}
  </td>
</tr>
                          ))

                        ) : (

                          <tr>
                            <td
                              colSpan={3}
                              className="px-4 py-8 text-center text-sm text-slate-500"
                            >
                              General information is not available.
                            </td>
                          </tr>

                        )

                      ) : (

                        /* OTHER DISCLOSURE SECTIONS */
                        section.items.map((item) => (

                          <tr
                            key={item.slNo}
                            className="border-b border-blue-50 transition hover:bg-[#F3F8FF]"
                          >

                            <td className="px-4 py-3 text-xs text-slate-600 sm:text-sm">
                              {item.slNo}
                            </td>

                            <td className="px-4 py-3 text-xs font-medium text-slate-700 sm:text-sm">
                              {item.particular}
                            </td>

                            <td className="px-4 py-3">

                              <a
                                href={item.url || "#"}
                                target={item.url ? "_blank" : undefined}
                                rel={item.url ? "noreferrer" : undefined}
                                onClick={(e) => {
                                  if (!item.url) {
                                    e.preventDefault();
                                  }
                                }}
                                className="inline-flex items-center gap-2 text-xs font-semibold text-[#0756C9] transition hover:text-[#00A0E3] sm:text-sm"
                              >
                                {getActionIcon(item.type)}

                                {item.action}

                                <ArrowRight size={12} />
                              </a>

                            </td>

                          </tr>

                        ))

                      )}

                    </React.Fragment>
                  );
                })}

              </tbody>

            </table>

          </div>

          {/* Footer */}
          <div className="border-t border-blue-100 bg-[#F5FAFF] px-4 py-3 text-center">

            <p className="text-[10px] font-medium text-slate-500 sm:text-xs">
              For further information, please contact the school administration.
            </p>

          </div>

        </div>
      </div>
    </section>
  );
}

