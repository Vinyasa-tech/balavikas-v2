
import React, { useEffect, useState } from "react";
import { FileDown } from "lucide-react";

import { getResultAcademic } from "@/services/resultAcademicsApi";

interface AcademicItem {
  id: number;
  title: string;
  fileName: string;
  fileUrl: string;
}

const ResultAcademic: React.FC = () => {
  const [academicRows, setAcademicRows] = useState<AcademicItem[]>([]);
  const [loading, setLoading] = useState(true);

  const fetchAcademicDocuments = async () => {
    try {
      const response = await getResultAcademic();

      console.log("ACADEMIC API RESPONSE:", response.data);

      setAcademicRows(response.data.data || []);
    } catch (error) {
      console.error("FETCH ACADEMIC DOCUMENTS ERROR:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchAcademicDocuments();
  }, []);

  return (
    <div className="overflow-hidden rounded-xl border border-[#D7EAFB] bg-white shadow-sm">

      {/* Section heading */}
      <div className="bg-[#EAF4FF] px-5 py-3">
        <h2 className="text-sm font-extrabold text-[#204B86] sm:text-base">
          C. RESULT AND ACADEMICS
        </h2>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full min-w-[650px] border-collapse text-left">
          <thead>
            <tr className="bg-[#F5F5F5]">
              <th className="w-[8%] border border-gray-300 px-4 py-3 text-sm font-bold text-[#204B86]">
                #
              </th>

              <th className="border border-gray-300 px-4 py-3 text-sm font-bold text-[#204B86]">
                Information
              </th>

              <th className="w-[28%] border border-gray-300 px-4 py-3 text-sm font-bold text-[#204B86]">
                Details
              </th>
            </tr>
          </thead>

          <tbody>
            {loading ? (
              <tr>
                <td colSpan={3} className="border border-gray-300 px-4 py-8 text-center text-sm text-slate-500">
                  Loading academic documents...
                </td>
              </tr>
            ) : academicRows.length > 0 ? (
              academicRows.map((item, index) => (
                <tr
                  key={item.id}
                  className="border-b border-gray-300 even:bg-[#F5F5F5] hover:bg-[#F0F8FF]"
                >
                  <td className="border border-gray-300 px-4 py-3 text-sm text-black">
                    {index + 1}
                  </td>

                  <td className="border border-gray-300 px-4 py-3 text-sm text-[#C62828]">
                    {item.title}
                  </td>

                  <td className="border border-gray-300 px-4 py-3">
                 <a
  href={item.fileUrl}
  target="_blank"
  rel="noreferrer"
  className="inline-flex items-center gap-2 text-sm font-medium text-[#0756C9] hover:text-[#00A0E3]"
>
  <FileDown className="h-4 w-4 text-red-500" />
  View Document
</a>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan={3} className="border border-gray-300 px-4 py-8 text-center text-sm text-slate-500">
                  No academic documents uploaded yet.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default ResultAcademic;
