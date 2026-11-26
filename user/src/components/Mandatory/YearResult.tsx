
import React, { useEffect, useState } from "react";

import { getYearResults } from "@/services/yearResultApi";

interface YearResultItem {
  id: number;
  year: string;
  totalStudents: number;
  passedStudents: number;
  result: number;
}

const YearResult: React.FC = () => {
  const [yearResultRows, setYearResultRows] = useState<YearResultItem[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  // GET YEAR RESULTS FROM API
  const fetchYearResults = async () => {
    try {
      setIsLoading(true);

      const response = await getYearResults();

      if (response.data.success) {
        setYearResultRows(response.data.data || []);
      } else {
        setYearResultRows([]);
      }
    } catch (error: any) {
      console.error("FETCH YEAR RESULTS ERROR:", error);

      setYearResultRows([]);

    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchYearResults();
  }, []);

  return (
    <div className="overflow-hidden rounded-xl border border-[#D7EAFB] bg-white shadow-sm">

      {/* SECTION HEADING */}
      <div className="bg-[#EAF4FF] px-5 py-3">
        <h2 className="text-sm font-extrabold text-[#204B86] sm:text-base">
          D. YEAR-WISE RESULTS
        </h2>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full min-w-[750px] border-collapse text-left">

          {/* TABLE HEADER */}
          <thead>
            <tr className="bg-gradient-to-r from-[#102F68] to-[#204B86] text-white">

              <th className="px-4 py-3 text-sm font-bold">
                #
              </th>

              <th className="px-4 py-3 text-sm font-bold">
                Academic Year
              </th>

              <th className="px-4 py-3 text-sm font-bold">
                Students Appeared
              </th>

              <th className="px-4 py-3 text-sm font-bold">
                Students Passed
              </th>

              <th className="px-4 py-3 text-sm font-bold">
                Pass Percentage
              </th>

            </tr>
          </thead>

          {/* TABLE BODY */}
          <tbody>

            {isLoading ? (
              <tr>
                <td
                  colSpan={5}
                  className="px-4 py-8 text-center text-sm text-slate-500"
                >
                  Loading year-wise results...
                </td>
              </tr>

            ) : yearResultRows.length > 0 ? (

              yearResultRows.map((item, index) => (
                <tr
                  key={item.id}
                  className="border-b border-gray-300 even:bg-[#F5F5F5] hover:bg-[#F0F8FF]"
                >

                  <td className="px-4 py-3 text-sm text-black">
                    {index + 1}
                  </td>

                  <td className="px-4 py-3 text-sm text-black">
                    {item.year}
                  </td>

                  <td className="px-4 py-3 text-sm text-black">
                    {item.totalStudents}
                  </td>

                  <td className="px-4 py-3 text-sm text-black">
                    {item.passedStudents}
                  </td>

                  <td className="px-4 py-3 text-sm font-semibold text-[#204B86]">
                    {Number(item.result).toFixed(2)}%
                  </td>

                </tr>
              ))

            ) : (

              <tr>
                <td
                  colSpan={5}
                  className="px-4 py-8 text-center text-sm text-slate-500"
                >
                  Year-wise result information is not available yet.
                </td>
              </tr>

            )}

          </tbody>
        </table>
      </div>
    </div>
  );
};

export default YearResult;
