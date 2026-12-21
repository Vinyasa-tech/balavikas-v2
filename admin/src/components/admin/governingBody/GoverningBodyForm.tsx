import {
  Users,
  User,
  Upload,
  Save,
  PencilLine,
  Trash2,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";

import React, {useState,useRef,useEffect,} from "react";
import {
  getGoverningBodyDepartment,
} from "@/services/governingBodyDepartmentApi";
import {getGoverningBody,saveGoverningBody,updateGoverningBody,deleteGoverningBody,} from "@/services/governingBodyApi";
import imageCompression from "browser-image-compression"; 
import { API_BASE_URL } from "@/config/constants";
import Pagination from "@/components/admin/pagination/Pagination";
const GoverningBodyForm = () => {
   const governingBodyPageRef =
    useRef<HTMLDivElement>(null);
  const photoRef =
    useRef<HTMLInputElement | null>(null);

  const [photoPreview, setPhotoPreview] =
    useState<string | null>(null);

const [departments, setDepartments] = useState<any[]>([]);

const [formData, setFormData] = useState({
  name: "",
  role: "",
  content: "",
  departmentId: "",
  photo: null as File | null,
});

  const [members, setMembers] =
  useState<any[]>([]);

const [editingId, setEditingId] =
  useState<string | null>(null);
const [currentPage, setCurrentPage] = useState(1);
const membersPerPage = 5;

const totalPages = Math.ceil(members.length / membersPerPage);

const startIndex = (currentPage - 1) * membersPerPage;

const currentMembers = members.slice(
  startIndex,
  startIndex + membersPerPage
);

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

const [oldPhoto, setOldPhoto] =
  useState("");

const fetchDepartments = async () => {
  try {
    const res = await getGoverningBodyDepartment();

    setDepartments(
      Array.isArray(res.data) ? res.data : []
    );
  } catch (error) {
    console.log("Department Fetch Error:", error);
  }
};
  //Backend connection

  const fetchMembers =
  async () => {

    try {

      const res =
        await getGoverningBody();

      setMembers(
        res.data
      );

    } catch(error) {

      console.log(error);

    }

  };
useEffect(() => {
  fetchMembers();
  fetchDepartments();
}, []);

const handleSubmit =
  async (
    e: React.FormEvent
  ) => {

    e.preventDefault();
if (!formData.name.trim()) {
  alert("Please enter member name");
  return;
}

if (!formData.departmentId) {
  alert("Please select a department");
  return;
}

if (!formData.role.trim()) {
  alert("Please enter role");
  return;
}

if (!formData.content.trim()) {
  alert("Please enter content");
  return;
}

if (!editingId && !formData.photo) {
  alert("Please upload a member photo");
  return;
}
    try {

      const data =
        new FormData();

      data.append(
        "name",
        formData.name
      );
      data.append("department_id", formData.departmentId);

      data.append(
        "role",
        formData.role
      );

      data.append(
        "content",
        formData.content
      );

      if (
        formData.photo
      ) {

        data.append(
          "photo",
          formData.photo
        );

      }

      data.append(
        "oldPhoto",
        oldPhoto
      );

      if (
        editingId
      ) {

        await updateGoverningBody(
          editingId,
          data
        );

        alert(
          "Member Updated"
        );

      } else {

        await saveGoverningBody(
          data
        );

        alert(
          "Member Saved"
        );

      }

     await fetchMembers();
setCurrentPage(1);

      setEditingId(
        null
      );

      setOldPhoto("");

      setPhotoPreview(
        null
      );

    setFormData({
  name: "",
  role: "",
  content: "",
  departmentId: "",
  photo: null,
});

    } catch(error) {

      console.log(error);

      alert(
        "Save Failed"
      );

    }

  };

const handlePhotoChange = async (
  e: React.ChangeEvent<HTMLInputElement>
) => {

  const file = e.target.files?.[0];

  if (!file) return;

  let finalFile = file;

  // Compress if larger than 200KB
  if (file.size > 200 * 1024) {

    try {

      const options = {
        maxSizeMB: 0.2, // 200KB
        maxWidthOrHeight: 1200,
        useWebWorker: true,
      };

      finalFile = await imageCompression(
        file,
        options
      );

      alert(
        `Photo compressed from ${Math.round(file.size / 1024)}KB to ${Math.round(finalFile.size / 1024)}KB`
      );

    } catch (error) {

      console.log(error);

      alert("Failed to compress image");

      return;

    }

  }

  setFormData({
    ...formData,
    photo: finalFile,
  });

  setPhotoPreview(
    URL.createObjectURL(finalFile)
  );

};
  return (
  <div
  ref={governingBodyPageRef}
  className="space-y-8 p-2 sm:p-4"
>
{/* ================= GOVERNING BODY HEADER ================= */}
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

  {/* Open Book Decoration */}
  <div className="pointer-events-none absolute -right-3 top-1/2 hidden -translate-y-1/2 sm:block">

    <div className="absolute -right-5 -top-8 h-40 w-40 rounded-full bg-[#00A0E3]/[0.06]" />

    <div className="absolute right-8 top-1/2 z-0 hidden -translate-y-1/2 sm:block">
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

    <div className="absolute bottom-5 left-0 top-5 w-1.5 rounded-r-full bg-gradient-to-b from-[#00A0E3] to-[#204B86]" />

    <div className="ml-1 flex h-16 w-16 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-[#00A0E3] to-[#204B86] shadow-md shadow-[#204B86]/20">
      <Users className="h-8 w-8 text-white" />
    </div>

    <div className="min-w-0">
      <span className="mb-2 inline-flex rounded-full border border-[#00A0E3]/10 bg-[#D9EDFF] px-3 py-1 text-[11px] font-medium text-[#204B86] sm:text-xs">
        Admin Governing Body Management
      </span>

      <h1 className="text-xl font-bold tracking-tight text-[#204B86] sm:text-2xl">
        Governing Body
      </h1>

      <p className="mt-1 text-sm text-slate-600">
        Add and manage governing body members.
      </p>
    </div>
  </div>
</div>

      {/* Form */}
     <Card className="rounded-3xl border border-[#D7EAFB] bg-white shadow-sm">
  <CardContent className="p-6">

          <form onSubmit={handleSubmit}className="space-y-6">

            <div className="grid gap-6 md:grid-cols-3">

              {/* Photo Upload */}
              <div className="flex flex-col items-center">

                <div
                  onClick={() =>
                    photoRef.current?.click()
                  }
                 className="flex h-32 w-32 cursor-pointer items-center justify-center overflow-hidden rounded-full border-2 border-dashed border-[#00A0E3] bg-[#EAF4FF] transition-all hover:bg-[#DCEEFF]"           >
                  {photoPreview ? (
                    <img
                      src={photoPreview}
                      alt="member"
                      className="h-full w-full object-cover"
                    />
                  ) : (
                    <User className="h-8 w-8 text-[#00A0E3]" />
                  )}
                </div>

                <input
                  hidden
                  type="file"
                  accept="image/*"
                  ref={photoRef}
                  onChange={handlePhotoChange}
                />

                <button
                  type="button"
                  onClick={() =>
                    photoRef.current?.click()
                  }
                  className="mt-3 flex items-center gap-1 text-sm font-medium text-[#204B86] hover:text-[#00A0E3]"
                >
                  <Upload size={16} />
                  Upload Photo
                </button>

              </div>

              {/* Fields */}
              <div className="col-span-2 space-y-5">

                <Input
                  placeholder="Member Name"
                  value={formData.name}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      name: e.target.value,
                    })
                  }
                 className="h-10 w-full rounded-lg border border-gray-300 bg-white px-4 py-2 text-sm text-slate-800 outline-none transition-all placeholder:text-slate-400 focus:border-[#00A0E3] focus:ring-2 focus:ring-[#00A0E3]/10"  />
<div>
  <label className="mb-2 block text-sm font-medium text-[#204B86]">
    Department
  </label>

  <select
    value={formData.departmentId}
    onChange={(e) =>
      setFormData({
        ...formData,
        departmentId: e.target.value,
      })
    }
    required
    className="h-10 w-full rounded-lg border border-gray-300 bg-white px-4 text-sm text-slate-800 outline-none transition-all focus:border-[#00A0E3] focus:ring-2 focus:ring-[#00A0E3]/10"
  >
    <option value="">Select Department</option>

    {departments.map((department: any) => (
      <option
        key={department.id}
        value={department.id}
      >
        {department.department_name}
      </option>
    ))}
  </select>
</div>
                <Input
                  placeholder="Role / Designation"
                  value={formData.role}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      role: e.target.value,
                    })
                  }
                  className="h-10 w-full rounded-lg border border-gray-300 bg-white px-4 py-2 text-sm text-slate-800 outline-none transition-all placeholder:text-slate-400 focus:border-[#00A0E3] focus:ring-2 focus:ring-[#00A0E3]/10"     />

                <textarea
                  rows={6}
                  placeholder="Content"
                  value={formData.content}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      content: e.target.value,
                    })
                  }
                 className="min-h-[150px] w-full resize-y rounded-lg border border-gray-300 bg-white px-4 py-3 text-sm text-slate-800 outline-none transition-all placeholder:text-slate-400 focus:border-[#00A0E3] focus:ring-2 focus:ring-[#00A0E3]/10"    />

              </div>

            </div>

         <Button
  type="submit"
  className="rounded-xl bg-gradient-to-r from-[#00A0E3] to-[#204B86] text-white transition-all hover:bg-[#00A0E3]"
>
  <Save className="mr-2 h-4 w-4" />
  {editingId ? "Update Member" : "Save Member"}
</Button>

          </form>

        </CardContent>

      </Card>

      {/* Members Table */}
  <Card className="overflow-hidden rounded-3xl border border-[#D7EAFB] bg-white shadow-sm">

        <CardContent className="p-0">

         <div className="border-b border-[#D7EAFB] bg-gradient-to-r from-[#F0F8FF] to-[#EAF5FF] p-6">
  <h2 className="text-2xl font-bold text-[#204B86]">
    Added Governing Body Members
  </h2>

  <p className="mt-1 text-sm text-slate-500">
    View and manage governing body members.
  </p>
</div>

          <div className="overflow-x-auto">

      <table className="w-full min-w-[1150px]">
              <thead>

               <tr className="border-b bg-[#F0F8FF]">

                  <th className="px-6 py-4 text-left font-semibold">
                    PHOTO
                  </th>

                  <th className="px-6 py-4 text-left font-semibold">
                    NAME
                  </th>
   <th className="px-6 py-4 text-left font-semibold">
      DEPARTMENT
    </th>
                  <th className="px-6 py-4 text-left font-semibold">
                    ROLE
                  </th>

                  <th className="px-6 py-4 text-left font-semibold">
                    CONTENT
                  </th>

                  <th className="px-6 py-4 text-left font-semibold">
                    ACTION
                  </th>

                </tr>

              </thead>

             <tbody>

{currentMembers.map(
  (item: any) => (

<tr
  key={item.id}
 className="border-b transition-colors hover:bg-[#F0F8FF]"
>

  <td className="px-6 py-4">

    <div className="h-12 w-12 overflow-hidden rounded-full border">

      <img
  src={`${API_BASE_URL}/files/${encodeURIComponent(item.photo)}`}
  alt={item.name}
  className="h-full w-full object-cover"
/>

    </div>

  </td>

  <td className="px-6 py-4">
    {item.name}
  </td>
{/* Department */}
<td className="px-6 py-4">
  <span className="inline-flex rounded-full bg-[#EAF4FF] px-3 py-1 text-sm font-medium text-[#204B86]">
    {item.department_name || "Not Assigned"}
  </span>
</td>
  <td className="px-6 py-4">
    {item.role}
  </td>

  <td className="px-6 py-4">
    {item.content}
  </td>

  <td className="px-6 py-4">

    <div className="flex gap-3">

      <Button
        type="button"
        variant="outline"
       className="border-[#00A0E3]/40 text-[#204B86] hover:bg-[#EAF4FF] hover:text-[#00A0E3]"
        onClick={() => {

       setFormData({
  name: item.name,
  role: item.role,
  content: item.content,
  departmentId: item.department_id
    ? String(item.department_id)
    : "",
  photo: null,
});
         setPhotoPreview(`${API_BASE_URL}/files/${encodeURIComponent(item.photo)}`
);

          setOldPhoto(
            item.photo
          );

          setEditingId(
            String(item.id)
          );

          setTimeout(() => {
  governingBodyPageRef.current?.scrollIntoView({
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

          if(
            window.confirm(
              "Delete Member?"
            )
          ){

            await deleteGoverningBody(
              String(item.id)
            );

          await fetchMembers();

          }

        }}
      >
        <Trash2 className="mr-2 h-4 w-4" />
        Delete
      </Button>

    </div>

  </td>

</tr>

))}
</tbody>

            </table>

          </div>
<div className="border-t px-6 py-4">
  <Pagination
    currentPage={currentPage}
    totalPages={totalPages}
    onPageChange={handlePageChange}
  />
</div>
        </CardContent>

      </Card>

    </div>
  );
};

export default GoverningBodyForm;