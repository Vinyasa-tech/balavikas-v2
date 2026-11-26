
import React, { useEffect, useState } from "react";
import { Building2 } from "lucide-react";
import { getGeneralInfo } from "@/services/generalInfoApi";

interface GeneralInfoData {
  school_name: string;
  affiliation_number: string;
  school_code: string;
  address: string;
  principal_name: string;
  principal_qualification: string;
  email: string;
  landline: string;
  mobile: string;
}

interface GeneralInfoRow {
  slNo: number;
  information: string;
  details: string;
}

const GeneralInfo: React.FC = () => {
  const [generalInfo, setGeneralInfo] =
    useState<GeneralInfoData | null>(null);

  const [isLoading, setIsLoading] = useState(true);
  const [errorMessage, setErrorMessage] = useState("");

  useEffect(() => {
    const fetchGeneralInfo = async () => {
      try {
        setIsLoading(true);
        setErrorMessage("");

        const response = await getGeneralInfo();

        const data = response.data?.data ?? null;

        setGeneralInfo(data);
      } catch (error) {
        console.error("General Information Error:", error);
        setErrorMessage("Failed to load general information.");
      } finally {
        setIsLoading(false);
      }
    };

    fetchGeneralInfo();
  }, []);

  const generalInfoRows: GeneralInfoRow[] = generalInfo
    ? [
        {
          slNo: 1,
          information: "Name of the School",
          details: generalInfo.school_name || "-",
        },
        {
          slNo: 2,
          information: "Affiliation Number",
          details: generalInfo.affiliation_number || "-",
        },
        {
          slNo: 3,
          information: "School Code",
          details: generalInfo.school_code || "-",
        },
        {
          slNo: 4,
          information: "Complete Address",
          details: generalInfo.address || "-",
        },
        {
          slNo: 5,
          information: "Principal Name & Qualification",
          details: [
            generalInfo.principal_name,
            generalInfo.principal_qualification,
          ]
            .filter(Boolean)
            .join(" ") || "-",
        },
        {
          slNo: 6,
          information: "School Email ID",
          details: generalInfo.email || "-",
        },
        {
          slNo: 7,
          information: "Contact Details (Landline/Mobile)",
          details: [
            generalInfo.landline,
            generalInfo.mobile,
          ]
            .filter(Boolean)
            .join(" / ") || "-",
        },
      ]
    : [];

  return (
    <div className="overflow-hidden rounded-xl border border-[#D7EAFB] bg-white shadow-sm">
      {/* Section heading */}
      <div className="flex items-center gap-3 bg-[#EAF4FF] px-5 py-3">
        <Building2 className="h-5 w-5 text-[#204B86]" />

        <h2 className="text-sm font-extrabold text-[#204B86] sm:text-base">
          A. GENERAL INFORMATION
        </h2>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full min-w-[650px] border-collapse text-left">
          <thead>
            <tr className="bg-gradient-to-r from-[#102F68] to-[#204B86] text-white">
              <th className="w-[8%] px-4 py-3 text-sm font-bold">
                #
              </th>

              <th className="w-[42%] px-4 py-3 text-sm font-bold">
                Information
              </th>

              <th className="px-4 py-3 text-sm font-bold">
                Details
              </th>
            </tr>
          </thead>

          <tbody>
            {isLoading ? (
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
            ) : generalInfoRows.length > 0 ? (
              generalInfoRows.map((item) => (
                <tr
                  key={item.slNo}
                  className="border-b border-gray-300 even:bg-[#F5F5F5] hover:bg-[#F0F8FF]"
                >
                  <td className="px-4 py-3 text-sm text-black">
                    {item.slNo}
                  </td>

                  <td className="px-4 py-3 text-sm font-medium text-[#C62828]">
                    {item.information}
                  </td>

                  <td className="px-4 py-3 text-sm text-black">
                    {item.details}
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td
                  colSpan={3}
                  className="px-4 py-8 text-center text-sm text-slate-500"
                >
                  No general information available.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default GeneralInfo;
