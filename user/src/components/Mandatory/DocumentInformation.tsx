
import React, { useEffect, useState } from "react";
import { FileText, FileDown } from "lucide-react";
import { getDocumentsInformation } from "@/services/documentsInformationApi";

interface DocumentItem {
  id: number;
  title: string;
  file_name: string;
  file_url?: string;
}

const DocumentInformation: React.FC = () => {
  const [documents, setDocuments] = useState<DocumentItem[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [errorMessage, setErrorMessage] = useState("");

  useEffect(() => {
    const fetchDocuments = async () => {
      try {
        setIsLoading(true);
        setErrorMessage("");

        const response = await getDocumentsInformation();

        // Backend returns { success: true, data: [...] }
        const data = response.data?.data ?? response.data;

        setDocuments(Array.isArray(data) ? data : []);
      } catch (error: any) {
        console.error("Documents Information Error:", error);

        setErrorMessage(
          error.response?.data?.message ||
          "Failed to load documents."
        );
      } finally {
        setIsLoading(false);
      }
    };

    fetchDocuments();
  }, []);

  return (
    <div className="overflow-hidden rounded-xl border border-[#D7EAFB] bg-white shadow-sm">
      {/* Section heading */}
      <div className="bg-[#EAF4FF] px-5 py-3">
        <h2 className="text-sm font-extrabold text-[#204B86] sm:text-base">
          B. DOCUMENTS AND INFORMATION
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
                Documents / Information
              </th>

              <th className="w-[28%] border border-gray-300 px-4 py-3 text-sm font-bold text-[#204B86]">
                Upload Document
              </th>
            </tr>
          </thead>

          <tbody>
            {isLoading ? (
              <tr>
                <td colSpan={3} className="px-4 py-8 text-center text-sm text-slate-500">
                  Loading documents...
                </td>
              </tr>
            ) : errorMessage ? (
              <tr>
                <td colSpan={3} className="px-4 py-8 text-center text-sm text-red-600">
                  {errorMessage}
                </td>
              </tr>
            ) : documents.length > 0 ? (
              documents.map((item, index) => (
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
                    {item.file_url ? (
                      <a
                        href={item.file_url}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-2 text-sm font-medium text-[#0756C9] hover:text-[#00A0E3]"
                      >
                        <FileDown className="h-4 w-4 text-red-500" />
                        View Document
                      </a>
                    ) : (
                      <span className="inline-flex items-center gap-2 text-sm text-slate-500">
                        <FileText className="h-4 w-4" />
                        Document URL unavailable
                      </span>
                    )}
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan={3} className="px-4 py-8 text-center text-sm text-slate-500">
                  No documents uploaded yet.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default DocumentInformation;
