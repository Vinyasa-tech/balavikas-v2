  import {Trophy,Save,PencilLine,Trash2,} from "lucide-react";
  import { Button } from "@/components/ui/button";
  import { Card, CardContent } from "@/components/ui/card";
  import { Input } from "@/components/ui/input";
 import React, { useState, useEffect, useRef } from "react";
  import {getAchievements,saveAchievement,updateAchievement,deleteAchievement,} from "@/services/achievementApi";
  import { API_BASE_URL } from "@/config/constants";
  import imageCompression from "browser-image-compression";
import Pagination from "@/components/admin/pagination/Pagination";

const AchievementsForm = () => {
  const achievementPageRef = useRef<HTMLDivElement>(null);
    const [formData, setFormData] = useState({
      achieverName: "",
      year: "",
      description: "",
      file_name: null as File | null,
    });

const [achievements, setAchievements] =useState<any[]>([]);
// ================= PAGINATION =================

const [currentPage, setCurrentPage] = useState(1);

const achievementsPerPage = 10;

const totalPages = Math.ceil(
  achievements.length / achievementsPerPage
);

const startIndex = (currentPage - 1) * achievementsPerPage;

const currentAchievements = achievements.slice(
  startIndex,
  startIndex + achievementsPerPage
);

const handlePageChange = (page: number) => {
  if (page >= 1 && page <= totalPages) {
    setCurrentPage(page);
  }
};

// Reset page when records are deleted
useEffect(() => {
  if (currentPage > totalPages) {
    setCurrentPage(Math.max(1, totalPages));
  }
}, [currentPage, totalPages]);
  const [editingId, setEditingId] =useState<string | null>(null);
  const [oldFile, setOldFile] =useState("");
    const fetchAchievements =
    async () => {

      try {

        const res =
          await getAchievements();

        setAchievements(
          res.data
        );

      } catch (error) {

        console.log(error);

      }

    };

  useEffect(() => {

    fetchAchievements();

  }, []);

  const handleSubmit =
    async (
      e: React.FormEvent
    ) => {

      e.preventDefault();

      try {

        const data =
          new FormData();

        data.append(
          "achieverName",
          formData.achieverName
        );

        data.append(
          "year",
          formData.year
        );

        data.append(
          "description",
          formData.description
        );

        if (formData.file_name) {

          data.append(
            "file",
            formData.file_name
          );

        }

        data.append(
          "oldFile",
          oldFile
        );

        if (
          editingId
        ) {

          await updateAchievement(
            editingId,
            data
          );

          alert(
            "Achievement Updated"
          );

        } else {

          await saveAchievement(
            data
          );

          alert(
            "Achievement Saved"
          );

        }

        fetchAchievements();

        setEditingId(
          null
        );

        setOldFile("");

        setFormData({
          achieverName: "",
          year: "",
          description: "",
          file_name: null,
        });

      } catch (error) {

        console.log(error);

        alert(
          "Save Failed"
        );

      }

    };

    return (
    <div ref={achievementPageRef} className="space-y-8 p-2 sm:p-4">
        {/* Header */}
        
{/* Header */}
<div className="relative mb-6 overflow-hidden rounded-xl border border-[#00A0E3]/10 bg-gradient-to-r from-[#F0F8FF] via-[#EAF5FF] to-[#DCEEFF] shadow-sm">

  {/* Decorative background circles */}
  <div className="pointer-events-none absolute -right-10 -top-16 h-48 w-48 rounded-full bg-[#00A0E3]/5" />
  <div className="pointer-events-none absolute -bottom-20 right-24 h-44 w-44 rounded-full bg-[#00A0E3]/10" />

  {/* Decorative dots */}
  <div className="pointer-events-none absolute right-28 top-5 hidden grid-cols-4 gap-3 opacity-40 sm:grid">
    {Array.from({ length: 12 }).map((_, index) => (
      <span
        key={index}
        className="h-1.5 w-1.5 rounded-full bg-[#00A0E3]/40"
      />
    ))}
  </div>

{/* Large subtle open-book decoration */}
<div className="pointer-events-none absolute -right-3 top-1/2 hidden -translate-y-1/2 sm:block">
  {/* Soft blue background circle */}
  <div className="absolute -right-5 -top-8 h-40 w-40 rounded-full bg-[#00A0E3]/[0.06]" />

  {/* Open book silhouette */}
  <div className="pointer-events-none absolute right-8 top-1/2 z-0 hidden -translate-y-1/2 sm:block">
  <svg
    viewBox="0 0 140 110"
    className="relative h-36 w-40 text-[#204B86] opacity-[0.09]"
    fill="currentColor"
    aria-hidden="true"
  >
    
    {/* Left page */}
    <path d="M8 22 C28 14 48 19 68 32 L68 91 C48 78 28 73 8 81 Z" />

    {/* Right page */}
    <path d="M72 32 C92 19 112 14 132 22 L132 81 C112 73 92 78 72 91 Z" />

    {/* Center spine */}
    <path d="M68 32 Q70 29 72 32 L72 91 Q70 88 68 91 Z" />

    {/* Bottom page edges */}
    <path d="M8 85 C30 78 49 83 68 96 C70 98 72 98 74 96 C93 83 112 78 132 85 L132 92 C110 85 91 91 72 104 L68 104 C49 91 30 85 8 92 Z" />
  </svg>

  {/* Decorative dots */}
  <div className="absolute right-5 top-0 grid grid-cols-4 gap-3 opacity-40">
    {Array.from({ length: 12 }).map((_, index) => (
      <span
        key={index}
        className="h-2 w-2 rounded-full bg-[#00A0E3]/50"
      />
    ))}
  </div>
</div>
</div>

  {/* Header content */}
  <div className="relative flex min-h-[132px] items-center gap-4 p-5 sm:p-6">

    {/* Left accent line */}
    <div className="absolute bottom-5 left-0 top-5 w-1.5 rounded-r-full bg-gradient-to-b from-[#00A0E3] to-[#204B86]" />

    {/* Icon */}
    <div className="ml-1 flex h-16 w-16 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-[#00A0E3] to-[#204B86] shadow-md shadow-[#204B86]/20">
      <Trophy className="h-8 w-8 text-white" />
    </div>

    {/* Header text */}
    <div className="min-w-0">
      <span className="mb-2 inline-flex rounded-full border border-[#00A0E3]/10 bg-[#D9EDFF] px-3 py-1 text-[11px] font-medium text-[#204B86] sm:text-xs">
        Admin Achievement Management
      </span>

      <h1 className="text-xl font-bold tracking-tight text-[#204B86] sm:text-2xl">
        Add Achievement
      </h1>

      <p className="mt-1 text-sm text-slate-600">
        Add achiever details and supporting documents.
      </p>
    </div>

  </div>
</div>


        {/* Form */}
        <Card className="rounded-3xl">

          <CardContent className="p-6">

            <form onSubmit={handleSubmit} className="space-y-6">

              <div>

                <label className="mb-2 block font-medium">
                  Achiever Name
                </label>

                <Input
                  placeholder="Enter achiever name"
                  className="w-full rounded-lg border border-gray-300 bg-white px-4 py-3 outline-none transition-all focus:border-[#00A0E3] focus:ring-2 focus:ring-[#00A0E3]/10"            value={formData.achieverName}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      achieverName: e.target.value,
                      
                    })
                  }
                />

              </div>

              <div>

                <label className="mb-2 block font-medium">
                  Year
                </label>

                <Input
                  placeholder="Ex: 2024-25"
                 className="w-full rounded-lg border border-gray-300 bg-white px-4 py-3 outline-none transition-all focus:border-[#00A0E3] focus:ring-2 focus:ring-[#00A0E3]/10"                  value={formData.year}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      year: e.target.value,
                    })
                  }
                />

              </div>

              <div>

                <label className="mb-2 block font-medium">
                  Description
                </label>

                <textarea
  rows={3}
  placeholder="Enter achievement description"
  value={formData.description}
  onChange={(e) =>
    setFormData({
      ...formData,
      description: e.target.value,
    })
  }
  className="w-full rounded-lg border border-gray-300 bg-white px-4 py-3 outline-none transition-all focus:border-[#00A0E3] focus:ring-2 focus:ring-[#00A0E3]/10"/>
              </div>

              <div>

                <label className="mb-2 block font-medium">
                  Upload Document
                </label>
<Input
  type="file"
  accept="image/*"
  onChange={async (e) => {
    const file = e.target.files?.[0];

    if (!file) return;

    let finalFile = file;

    if (file.size > 200 * 1024) {
      try {
        const options = {
          maxSizeMB: 0.2,
          maxWidthOrHeight: 1200,
          useWebWorker: true,
        };

        finalFile = await imageCompression(file, options);

        alert(
          `Document compressed from ${Math.round(
            file.size / 1024
          )}KB to ${Math.round(
            finalFile.size / 1024
          )}KB`
        );
      } catch (error) {
        console.error(error);
        alert("Failed to compress document");
        return;
      }
    }

    setFormData({
      ...formData,
      file_name: finalFile,
    });
  }}
  className="
  h-10 w-full rounded-lg
  border border-gray-300
  bg-white px-4
  outline-none
  file:mr-4
  file:rounded-md
  file:border-0
  file:bg-[#EAF4FF]
  file:px-3
  file:py-1
  file:text-sm
  file:font-medium
  file:text-[#204B86]
  hover:file:bg-[#DCEEFF]
  focus:border-[#00A0E3]
  focus:ring-2
  focus:ring-[#00A0E3]/10
"
/>
              </div>

          <Button
  type="submit"
  className="rounded-xl bg-gradient-to-r from-[#00A0E3] to-[#204B86] text-white transition-all hover:bg-[#00A0E3]"
>
  <Save className="mr-2 h-4 w-4" />
  {editingId ? "Update Achievement" : "Save Achievement"}
</Button>

            </form>

          </CardContent>

        </Card>

        {/* Table */}
        <Card className="rounded-3xl">

          <CardContent className="p-0">

            <div className="border-b p-6">

              <h2 className="text-2xl font-bold text-slate-900">
                Added Achievements
              </h2>

              <p className="mt-1 text-sm text-slate-500">
                View and manage achievement records.
              </p>

            </div>

            <div className="overflow-x-auto">

              <table className="w-full min-w-[1000px]">

                <thead>

                 <tr className="border-b bg-[#F0F8FF]">

                    <th className="px-6 py-4 text-left font-semibold">
                      ACHIEVER NAME
                    </th>

                    <th className="px-6 py-4 text-left font-semibold">
                      YEAR
                    </th>

                    <th className="px-6 py-4 text-left font-semibold">
                      DESCRIPTION
                    </th>

                    <th className="px-6 py-4 text-left font-semibold">
                      DOCUMENT
                    </th>

                    <th className="px-6 py-4 text-left font-semibold">
                      ACTION
                    </th>

                  </tr>

                </thead>

                <tbody>
              
{currentAchievements.map(
  (item: any) => (

      <tr
        key={item.id}
       className="border-b transition-colors hover:bg-[#F0F8FF]"
      >  

        <td className="px-6 py-4">
          {item.achiever_name}
        </td>

        <td className="px-6 py-4">
          {item.year}
        </td>

        <td className="px-6 py-4">
          {item.description}
        </td>

        <td className="px-6 py-4">

    <a href={`${API_BASE_URL}/files/${encodeURIComponent(item.file_name)}`}
    target="_blank"
    rel="noreferrer"
    className="text-blue-600 underline"
  >
    View Document
  </a>

        </td>

        <td className="px-6 py-4">

          <div className="flex gap-2">

            <Button
              type="button"
              variant="outline"
              className="border-[#00A0E3]/40 text-[#204B86] hover:bg-[#EAF4FF] hover:text-[#00A0E3]"
              onClick={() => {

                setFormData({
                  achieverName:
                    item.achiever_name,
                  year:
                    item.year,
                  description:
                    item.description,
                  file_name: null,
                });

                setEditingId(
                  String(item.id)
                );

           setOldFile(item.file_name);

setTimeout(() => {
  achievementPageRef.current?.scrollIntoView({
    behavior: "smooth",
    block: "start",
  });
}, 100);

              }}
            >
              <PencilLine className="mr-2 h-4 w-4" />
              Edit
            </Button>

            <Button
              type="button"
              variant="outline"
              className="border-red-300 text-red-600"
              onClick={async () => {

                if (
                  window.confirm(
                    "Delete Achievement?"
                  )
                ) {

                  await deleteAchievement(
                    String(item.id)
                  );

                  fetchAchievements();

                }

              }}
            >
              <Trash2 className="mr-2 h-4 w-4" />
              Delete
            </Button>

          </div>

        </td>

      </tr>

    )
  )}

                </tbody>

                     </table>

            </div>

            {/* Pagination */}
            <Pagination
              currentPage={currentPage}
              totalPages={totalPages}
              onPageChange={handlePageChange}
            />

          </CardContent>

        </Card>

      </div>
    );
  };

  export default AchievementsForm;