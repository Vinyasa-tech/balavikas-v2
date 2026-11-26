
import React, { useEffect, useRef, useState } from "react";

import {
  Users,
  Plus,
  Trash2,
  Save,
  PencilLine,
  FileText,
} from "lucide-react";

import {
  getClubs,
  getClubById,
  saveClub,
  updateClub,
  deleteClub,
} from "@/services/clubsApi";

import { getClubsCategory } from "@/services/clubsCategoryApi";
import { API_BASE_URL } from "@/config/constants";

import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

import imageCompression from "browser-image-compression";
import Pagination from "@/components/admin/pagination/Pagination";

const ClubsForm: React.FC = () => {
  const clubsPageRef = useRef<HTMLDivElement>(null);

  const [formData, setFormData] = useState({
    clubName: "",
    category: "",
    shortDescription: "",
    image: null as File | null,
  });

  const [clubCategories, setClubCategories] = useState<any[]>([]);
  const [clubs, setClubs] = useState<any[]>([]);
  const [currentPage, setCurrentPage] = useState(1);

  const [editingId, setEditingId] = useState<number | null>(null);
  const [oldImage, setOldImage] = useState("");
  const [isSaving, setIsSaving] = useState(false);

  const [overview, setOverview] = useState([
    { paragraph: "" },
  ]);

  const [coordinators, setCoordinators] = useState([
    { name: "", designation: "" },
  ]);

  const clubsPerPage = 10;

  const totalPages = Math.ceil(clubs.length / clubsPerPage);
  const startIndex = (currentPage - 1) * clubsPerPage;

  const currentClubs = clubs.slice(
    startIndex,
    startIndex + clubsPerPage
  );

  // ================= PAGINATION =================

  const handlePageChange = (page: number) => {
    if (page >= 1 && page <= totalPages) {
      setCurrentPage(page);
    }
  };

  useEffect(() => {
    if (currentPage > totalPages) {
      setCurrentPage(Math.max(1, totalPages));
    }
  }, [currentPage, totalPages]);

  // ================= LOAD CATEGORIES =================

  const loadClubCategories = async () => {
    try {
      const res = await getClubsCategory();
      setClubCategories(Array.isArray(res.data) ? res.data : []);
    } catch (error) {
      console.error("Club Categories Error:", error);
    }
  };

  // ================= LOAD CLUBS =================

  const loadClubs = async () => {
    try {
      const res = await getClubs();
      setClubs(Array.isArray(res.data) ? res.data : []);
    } catch (error) {
      console.error("Clubs Loading Error:", error);
    }
  };

  useEffect(() => {
    loadClubs();
    loadClubCategories();
  }, []);

  // ================= OVERVIEW FUNCTIONS =================

  const addOverview = () => {
    setOverview((prev) => [
      ...prev,
      { paragraph: "" },
    ]);
  };

  const handleOverviewChange = (
    index: number,
    value: string
  ) => {
    setOverview((prev) =>
      prev.map((item, i) =>
        i === index ? { ...item, paragraph: value } : item
      )
    );
  };

  // ================= COORDINATOR FUNCTIONS =================

  const addCoordinator = () => {
    setCoordinators((prev) => [
      ...prev,
      { name: "", designation: "" },
    ]);
  };

  const handleCoordinatorChange = (
    index: number,
    field: "name" | "designation",
    value: string
  ) => {
    setCoordinators((prev) =>
      prev.map((item, i) =>
        i === index ? { ...item, [field]: value } : item
      )
    );
  };

  // ================= IMAGE COMPRESSION =================

  const handleImageChange = async (
    e: React.ChangeEvent<HTMLInputElement>
  ) => {
    const file = e.target.files?.[0];

    if (!file) return;

    if (!file.type.startsWith("image/")) {
      alert("Please select a valid image.");
      e.target.value = "";
      return;
    }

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
          `Image compressed successfully!\n\nOriginal: ${Math.round(
            file.size / 1024
          )} KB\nCompressed: ${Math.round(
            finalFile.size / 1024
          )} KB`
        );
      } catch (error) {
        console.error("Image compression failed:", error);
        alert("Failed to compress club image.");
        return;
      }
    } else {
      alert(
        `Image size is already below 200 KB.\n\nImage size: ${Math.round(
          file.size / 1024
        )} KB`
      );
    }

    setFormData((prev) => ({
      ...prev,
      image: finalFile,
    }));
  };

  // ================= RESET FORM =================

  const resetForm = () => {
    setEditingId(null);
    setOldImage("");

    setFormData({
      clubName: "",
      category: "",
      shortDescription: "",
      image: null,
    });

    setOverview([{ paragraph: "" }]);
    setCoordinators([{ name: "", designation: "" }]);
  };

  // ================= SAVE / UPDATE CLUB =================

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!formData.clubName.trim()) {
      alert("Club Name is required.");
      return;
    }

    if (!formData.category) {
      alert("Please select a club category.");
      return;
    }

    try {
      setIsSaving(true);

      const data = new FormData();

      data.append("clubName", formData.clubName.trim());
      data.append("clubCategory", formData.category);
      data.append(
        "clubShortDescription",
        formData.shortDescription
      );

      if (formData.image) {
        data.append("clubImage", formData.image);
      }

      data.append("overview", JSON.stringify(overview));
      data.append("coordinators", JSON.stringify(coordinators));

      if (editingId) {
        data.append("oldImage", oldImage);

        await updateClub(editingId, data);
        alert("Club Updated Successfully");
      } else {
        await saveClub(data);
        alert("Club Saved Successfully");
      }

      resetForm();
      await loadClubs();
    } catch (error: any) {
      console.error("Save Club Error:", error);

      alert(
        error?.response?.data?.message ||
          "Something went wrong."
      );
    } finally {
      setIsSaving(false);
    }
  };

  // ================= DELETE CLUB =================

  const handleDelete = async (id: number) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this club?"
    );

    if (!confirmed) return;

    try {
      await deleteClub(id);

      alert("Club deleted successfully!");
      await loadClubs();
    } catch (error: any) {
      console.error("Delete Club Error:", error);

      alert(
        error?.response?.data?.message ||
          "Failed to delete club."
      );
    }
  };

  // ================= EDIT CLUB =================

  const handleEdit = async (club: any) => {
    try {
      const res = await getClubById(club.id);
      const data = res.data;

      setEditingId(club.id);
      setOldImage(data.club.club_image || "");

      setFormData({
        clubName: data.club.club_name || "",
        category: data.club.club_category || "",
        shortDescription:
          data.club.club_short_description || "",
        image: null,
      });

      setOverview(
        data.overview?.length
          ? data.overview.map((item: any) => ({
              paragraph: item.overview_content,
            }))
          : [{ paragraph: "" }]
      );

      setCoordinators(
        data.coordinators?.length
          ? data.coordinators.map((item: any) => ({
              name: item.club_faculty_name,
              designation: item.club_faculty_designation,
            }))
          : [{ name: "", designation: "" }]
      );

      setTimeout(() => {
        clubsPageRef.current?.scrollIntoView({
          behavior: "smooth",
          block: "start",
        });
      }, 100);
    } catch (error) {
      console.error("Edit Club Error:", error);
      alert("Unable to load club.");
    }
  };

  return (
    <div
      ref={clubsPageRef}
      className="space-y-6 p-2 sm:p-4"
    >
      {/* ================= HEADER ================= */}

      {/* ================= HEADER ================= */}

<div className="relative mb-6 overflow-hidden rounded-xl border border-[#00A0E3]/10 bg-gradient-to-r from-[#F0F8FF] via-[#EAF5FF] to-[#DCEEFF] shadow-sm">

  {/* BACKGROUND DECORATION */}
  <div className="pointer-events-none absolute -right-10 -top-16 h-48 w-48 rounded-full bg-[#00A0E3]/5" />

  <div className="pointer-events-none absolute -bottom-20 right-24 h-44 w-44 rounded-full bg-[#00A0E3]/10" />

  <div className="pointer-events-none absolute right-28 top-5 hidden grid-cols-4 gap-3 opacity-40 sm:grid">
    {Array.from({ length: 12 }).map((_, index) => (
      <span
        key={index}
        className="h-1.5 w-1.5 rounded-full bg-[#00A0E3]/40"
      />
    ))}
  </div>

  {/* BOOK DECORATION */}
  <div className="pointer-events-none absolute -right-3 top-1/2 hidden -translate-y-1/2 sm:block">

    <div className="absolute -right-5 -top-8 h-40 w-40 rounded-full bg-[#00A0E3]/[0.06]" />

    <div className="absolute right-8 top-1/2 z-0 -translate-y-1/2">

      <svg
        viewBox="0 0 140 110"
        className="relative h-36 w-40 text-[#204B86] opacity-[0.09]"
        fill="currentColor"
        aria-hidden="true"
      >
        <path d="M8 22 C28 14 48 19 68 32 L68 91 C48 78 28 73 8 81 Z" />

        <path d="M72 32 C92 19 112 14 132 22 L132 81 C112 73 92 78 72 91 Z" />

        <path d="M68 32 Q70 29 72 32 L72 91 Q70 88 68 91 Z" />

        <path d="M8 85 C30 78 49 83 68 96 C70 98 72 98 74 96 C93 83 112 78 132 85 L132 92 C110 85 91 91 72 104 L68 104 C49 91 30 85 8 92 Z" />
      </svg>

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

  {/* HEADER CONTENT */}
  <div className="relative flex min-h-[132px] items-center gap-4 p-5 sm:p-6">

    <div className="absolute bottom-5 left-0 top-5 w-1.5 rounded-r-full bg-gradient-to-b from-[#00A0E3] to-[#204B86]" />

    <div className="ml-1 flex h-16 w-16 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-[#00A0E3] to-[#204B86] shadow-md shadow-[#204B86]/20">
      <Users className="h-8 w-8 text-white" />
    </div>

    <div className="relative z-10 min-w-0">

      <span className="mb-2 inline-flex rounded-full border border-[#00A0E3]/10 bg-[#D9EDFF] px-3 py-1 text-[11px] font-medium text-[#204B86] sm:text-xs">
        Clubs Management
      </span>

      <h1 className="text-xl font-bold tracking-tight text-[#204B86] sm:text-2xl">
        Clubs
      </h1>

      <p className="mt-1 text-sm text-slate-600">
        Create and manage club information.
      </p>

    </div>
  </div>
</div>
      {/* ================= CLUB FORM ================= */}

      <Card className="overflow-hidden rounded-2xl border border-[#D7EAFB] bg-white shadow-sm">
        <CardContent className="p-5 sm:p-7">

          <div className="mb-6">
            <h2 className="text-xl font-bold text-[#14284B]">
              {editingId ? "Update Club" : "Add New Club"}
            </h2>

            <p className="mt-1 text-sm text-slate-500">
              Enter club details, overview and faculty coordinators.
            </p>
          </div>

          <form
            onSubmit={handleSubmit}
            className="space-y-7"
          >
            {/* CLUB NAME AND CATEGORY */}

            <div className="grid gap-5 md:grid-cols-2">

              <div>
                <label className="mb-2 block text-sm font-semibold text-[#204B86]">
                  Club Name
                </label>

                <Input
                  placeholder="Enter Club Name"
                  value={formData.clubName}
                  onChange={(e) =>
                    setFormData((prev) => ({
                      ...prev,
                      clubName: e.target.value,
                    }))
                  }
                  className="h-11 rounded-lg border-[#D7EAFB] bg-white px-4 text-sm focus-visible:border-[#00A0E3] focus-visible:ring-[#00A0E3]/20"
                />
              </div>

              <div>
                <label className="mb-2 block text-sm font-semibold text-[#204B86]">
                  Club Category
                </label>

                <select
                  value={formData.category}
                  onChange={(e) =>
                    setFormData((prev) => ({
                      ...prev,
                      category: e.target.value,
                    }))
                  }
                  className="h-11 w-full rounded-lg border border-[#D7EAFB] bg-white px-3 text-sm text-slate-700 outline-none transition focus:border-[#00A0E3] focus:ring-2 focus:ring-[#00A0E3]/20"
                >
                  <option value="">
                    Select Club Category
                  </option>

                  {clubCategories.map((item) => (
                    <option
                      key={item.id}
                      value={item.club_category_name}
                    >
                      {item.club_category_name}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {/* SHORT DESCRIPTION */}

            <div>
              <label className="mb-2 block text-sm font-semibold text-[#204B86]">
                Short Description
              </label>

              <Textarea
                rows={4}
                placeholder="Enter Short Description"
                value={formData.shortDescription}
                onChange={(e) =>
                  setFormData((prev) => ({
                    ...prev,
                    shortDescription: e.target.value,
                  }))
                }
                className="min-h-[100px] rounded-lg border-[#D7EAFB] bg-white px-4 py-3 text-sm focus-visible:border-[#00A0E3] focus-visible:ring-[#00A0E3]/20"
              />
            </div>

            {/* CLUB IMAGE */}

            <div>
              <label className="mb-2 block text-sm font-semibold text-[#204B86]">
                Club Image
              </label>

              <Input
                type="file"
                accept="image/*"
                onChange={handleImageChange}
                className="h-11 rounded-lg border-[#D7EAFB] bg-white px-3 py-2 text-sm file:mr-3 file:rounded-md file:border-0 file:bg-[#EAF4FF] file:px-3 file:py-1 file:font-medium file:text-[#204B86] hover:file:bg-[#DCEEFF]"
              />

              {formData.image && (
                <p className="mt-2 text-xs text-[#204B86]">
                  Selected: {formData.image.name}
                </p>
              )}

              {oldImage && (
                <div className="mt-3">
                  <p className="mb-2 text-xs font-medium text-slate-500">
                    Current Image
                  </p>

                  <img
                    src={`${API_BASE_URL}/files/${encodeURIComponent(oldImage)}`}
                    alt="Current Club"
                    className="h-28 w-36 rounded-xl border border-[#D7EAFB] object-cover shadow-sm"
                  />
                </div>
              )}
            </div>

            {/* ================= OVERVIEW ================= */}

            <div className="rounded-2xl border border-[#D7EAFB] bg-[#F8FBFF] p-4 sm:p-6">

              <div className="mb-5 flex flex-wrap items-center justify-between gap-3">

                <div>
                  <h3 className="text-lg font-bold text-[#14284B]">
                    Club Overview
                  </h3>

                  <p className="mt-1 text-xs text-slate-500">
                    Add paragraphs describing the club.
                  </p>
                </div>

                <Button
                  type="button"
                  onClick={addOverview}
                  className="rounded-lg bg-[#204B86] text-white hover:bg-[#00A0E3]"
                >
                  <Plus className="mr-2 h-4 w-4" />
                  Add Paragraph
                </Button>
              </div>

              <div className="space-y-4">
                {overview.map((item, index) => (
                  <div
                    key={index}
                    className="rounded-xl border border-[#D7EAFB] bg-white p-4"
                  >
                    <label className="mb-2 block text-xs font-semibold text-[#204B86]">
                      Paragraph {index + 1}
                    </label>

                    <Textarea
                      rows={4}
                      placeholder={`Enter paragraph ${index + 1}`}
                      value={item.paragraph}
                      onChange={(e) =>
                        handleOverviewChange(index, e.target.value)
                      }
                      className="min-h-[90px] rounded-lg border-[#D7EAFB] bg-white px-4 py-3 text-sm focus-visible:border-[#00A0E3] focus-visible:ring-[#00A0E3]/20"
                    />
                  </div>
                ))}
              </div>
            </div>

            {/* ================= COORDINATORS ================= */}

            <div className="rounded-2xl border border-[#D7EAFB] bg-[#F8FBFF] p-4 sm:p-6">

              <div className="mb-5 flex flex-wrap items-center justify-between gap-3">

                <div>
                  <h3 className="text-lg font-bold text-[#14284B]">
                    Club Faculty Coordinators
                  </h3>

                  <p className="mt-1 text-xs text-slate-500">
                    Add faculty names and their designations.
                  </p>
                </div>

                <Button
                  type="button"
                  onClick={addCoordinator}
                  className="rounded-lg bg-[#204B86] text-white hover:bg-[#00A0E3]"
                >
                  <Plus className="mr-2 h-4 w-4" />
                  Add Coordinator
                </Button>
              </div>

              <div className="space-y-4">
                {coordinators.map((item, index) => (
                  <div
                    key={index}
                    className="grid gap-4 rounded-xl border border-[#D7EAFB] bg-white p-4 md:grid-cols-2"
                  >
                    <div>
                      <label className="mb-2 block text-xs font-semibold text-[#204B86]">
                        Faculty Name
                      </label>

                      <Input
                        placeholder="Enter Faculty Name"
                        value={item.name}
                        onChange={(e) =>
                          handleCoordinatorChange(
                            index,
                            "name",
                            e.target.value
                          )
                        }
                        className="h-11 rounded-lg border-[#D7EAFB] focus-visible:border-[#00A0E3] focus-visible:ring-[#00A0E3]/20"
                      />
                    </div>

                    <div>
                      <label className="mb-2 block text-xs font-semibold text-[#204B86]">
                        Designation
                      </label>

                      <Input
                        placeholder="Enter Designation"
                        value={item.designation}
                        onChange={(e) =>
                          handleCoordinatorChange(
                            index,
                            "designation",
                            e.target.value
                          )
                        }
                        className="h-11 rounded-lg border-[#D7EAFB] focus-visible:border-[#00A0E3] focus-visible:ring-[#00A0E3]/20"
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* SAVE BUTTON */}

            <div className="flex flex-wrap justify-end gap-3 pt-2">

              {editingId && (
                <Button
                  type="button"
                  variant="outline"
                  onClick={resetForm}
                  className="rounded-lg border-[#D7EAFB] px-6 text-[#204B86] hover:bg-[#EAF4FF]"
                >
                  Cancel
                </Button>
              )}

              <Button
                type="submit"
                disabled={isSaving}
                className="rounded-lg bg-gradient-to-r from-[#00A0E3] to-[#204B86] px-7 text-white shadow-sm hover:opacity-90"
              >
                <Save className="mr-2 h-4 w-4" />

                {isSaving
                  ? "Saving..."
                  : editingId
                  ? "Update Club"
                  : "Save Club"}
              </Button>
            </div>
          </form>
        </CardContent>
      </Card>

      {/* ================= ADDED CLUBS ================= */}

      <Card className="overflow-hidden rounded-2xl border border-[#D7EAFB] bg-white shadow-sm">

        <CardContent className="p-0">

          <div className="border-b border-[#D7EAFB] bg-gradient-to-r from-[#F0F8FF] to-white p-5 sm:p-6">

            <h2 className="text-xl font-bold text-[#14284B]">
              Added Clubs
            </h2>

            <p className="mt-1 text-sm text-slate-500">
              View and manage all added clubs.
            </p>
          </div>

          <div className="overflow-x-auto">

            <table className="w-full min-w-[1000px]">

              <thead>
                <tr className="border-b border-[#D7EAFB] bg-[#F0F8FF]">

                  <th className="px-5 py-4 text-left text-xs font-bold text-[#204B86]">
                    SL.NO
                  </th>

                  <th className="px-5 py-4 text-left text-xs font-bold text-[#204B86]">
                    IMAGE
                  </th>

                  <th className="px-5 py-4 text-left text-xs font-bold text-[#204B86]">
                    CLUB NAME
                  </th>

                  <th className="px-5 py-4 text-left text-xs font-bold text-[#204B86]">
                    CATEGORY
                  </th>

                  <th className="px-5 py-4 text-left text-xs font-bold text-[#204B86]">
                    OVERVIEW
                  </th>

                  <th className="px-5 py-4 text-left text-xs font-bold text-[#204B86]">
                    COORDINATORS
                  </th>

                  <th className="px-5 py-4 text-left text-xs font-bold text-[#204B86]">
                    ACTION
                  </th>
                </tr>
              </thead>

              <tbody>
                {clubs.length > 0 ? (
                  currentClubs.map((club, index) => (
                    <tr
                      key={club.id}
                      className="border-b border-[#E7F1FA] transition-colors hover:bg-[#F5FAFF]"
                    >
                      <td className="px-5 py-4 text-sm text-slate-500">
                        {startIndex + index + 1}
                      </td>

                      <td className="px-5 py-4">
                        <img
                          src={`${API_BASE_URL}/files/${encodeURIComponent(
                            club.club_image
                          )}`}
                          alt={club.club_name}
                          className="h-14 w-16 rounded-lg border border-[#D7EAFB] object-cover"
                        />
                      </td>

                      <td className="px-5 py-4 text-sm font-semibold text-[#14284B]">
                        {club.club_name}
                      </td>

                      <td className="px-5 py-4 text-sm text-slate-600">
                        {club.club_category}
                      </td>

                      <td className="px-5 py-4 text-sm text-slate-600">
                        <div
                          className="max-w-[250px] truncate whitespace-nowrap"
                          title={
                            club.overview
                              ? club.overview.split("||").join(" • ")
                              : ""
                          }
                        >
                          {club.overview
                            ? club.overview.split("||").join(" • ")
                            : "-"}
                        </div>
                      </td>

                      <td className="px-5 py-4 text-sm text-slate-600">
                        {club.coordinators
                          ? club.coordinators
                              .split("||")
                              .map((item: string, index: number) => (
                                <p key={index}>
                                  • {item}
                                </p>
                              ))
                          : "-"}
                      </td>

                      <td className="px-5 py-4">
                        <div className="flex gap-2">

                          <Button
                            type="button"
                            size="sm"
                            variant="outline"
                            onClick={() => handleEdit(club)}
                            className="border-[#00A0E3]/40 text-[#204B86] hover:bg-[#EAF4FF]"
                          >
                            <PencilLine className="h-4 w-4" />
                          </Button>

                          <Button
                            type="button"
                            size="sm"
                            variant="outline"
                            onClick={() => handleDelete(club.id)}
                            className="border-red-200 text-red-600 hover:bg-red-50"
                          >
                            <Trash2 className="h-4 w-4" />
                          </Button>

                        </div>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td
                      colSpan={7}
                      className="py-12 text-center text-sm text-slate-500"
                    >
                      No Clubs Found
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>

          {/* PAGINATION */}

          {totalPages > 0 && (
            <div className="border-t border-[#D7EAFB] px-5 py-4 sm:px-6">
              <Pagination
                currentPage={currentPage}
                totalPages={totalPages}
                onPageChange={handlePageChange}
              />
            </div>
          )}

        </CardContent>
      </Card>
    </div>
  );
};

export default ClubsForm;
