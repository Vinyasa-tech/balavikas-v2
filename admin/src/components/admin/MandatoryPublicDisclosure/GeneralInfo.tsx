import React, { useEffect, useRef, useState } from "react";

import {
  Building2,
  Save,
  RotateCcw,
  FileText,
  School,
  MapPin,
  UserRound,
  Mail,
  Phone,
  Hash,
  Pencil,
  Trash2,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";

import {
  getGeneralInfo,
  saveGeneralInfo,
  updateGeneralInfo,
  deleteGeneralInfo,
} from "@/services/generalInfoApi";
interface GeneralInfoForm {
  schoolName: string;
  affiliationNumber: string;
  schoolCode: string;
  address: string;
  principalName: string;
  principalQualification: string;
  email: string;
  landline: string;
  mobile: string;
}


const initialFormData: GeneralInfoForm = {
  schoolName: "",
  affiliationNumber: "",
  schoolCode: "",
  address: "",
  principalName: "",
  principalQualification: "",
  email: "",
  landline: "",
  mobile: "",
};

interface SavedGeneralInfo {
  id: number;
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


const GeneralInfo = () => {
  // Form data
  const [formData, setFormData] =
    useState<GeneralInfoForm>({ ...initialFormData });

  // Saved database record
  const [savedGeneralInfo, setSavedGeneralInfo] =
    useState<SavedGeneralInfo | null>(null);

  // Status states
  const [successMessage, setSuccessMessage] = useState("");
  const [errorMessage, setErrorMessage] = useState("");
const [isEditing, setIsEditing] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);
const formSectionRef = useRef<HTMLDivElement>(null);
  // Input styling
  const inputClass =
    "h-11 w-full rounded-lg border border-[#D7E3F0] bg-white px-4 text-sm text-[#14284B] placeholder:text-gray-400 focus-visible:border-[#00A0E3] focus-visible:ring-2 focus-visible:ring-[#00A0E3]/20";

  // FETCH GENERAL INFORMATION
const fetchGeneralInfo = async () => {
  try {
    setIsLoading(true);
    setErrorMessage("");

    const response = await getGeneralInfo();

    if (response.data.success && response.data.data) {
      setSavedGeneralInfo(response.data.data);
    } else {
      setSavedGeneralInfo(null);
    }
  } catch (error: any) {
    console.error("Fetch General Information Error:", error);

    setErrorMessage(
      error.response?.data?.message ||
        "Failed to load general information."
    );
  } finally {
    setIsLoading(false);
  }
};

  // LOAD DATA WHEN PAGE OPENS
  useEffect(() => {
    fetchGeneralInfo();
  }, []);

  // HANDLE INPUT CHANGE
  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));

    setSuccessMessage("");
    setErrorMessage("");
  };

  // RESET FORM
 // RESET FORM
const handleReset = () => {
  setFormData({ ...initialFormData });

  setIsEditing(false);

  setSuccessMessage("");
  setErrorMessage("");
};

  // SAVE GENERAL INFORMATION
const handleSubmit = async (
  e: React.FormEvent<HTMLFormElement>
) => {
  e.preventDefault();

  try {
    setIsSaving(true);
    setSuccessMessage("");
    setErrorMessage("");

    const response = isEditing
      ? await updateGeneralInfo(formData)
      : await saveGeneralInfo(formData);

    if (response.data.success) {
      setSuccessMessage(
        response.data.message ||
          "General information saved successfully."
      );

      // Clear form after saving
      setFormData({ ...initialFormData });

      // Exit edit mode
      setIsEditing(false);

      // Refresh table data
      await fetchGeneralInfo();
    } else {
      setErrorMessage(
        response.data.message || "Failed to save information."
      );
    }
  } catch (error: any) {
    console.error("Save General Information Error:", error);

    setErrorMessage(
      error.response?.data?.message ||
        "Failed to save general information."
    );
  } finally {
    setIsSaving(false);
  }
};

  // DELETE GENERAL INFORMATION
  const handleDelete = async () => {
    if (!savedGeneralInfo) return;

    const confirmed = window.confirm(
      "Are you sure you want to delete the saved general information?"
    );

    if (!confirmed) return;

    try {
      setIsDeleting(true);
      setErrorMessage("");
      setSuccessMessage("");

      const response = await deleteGeneralInfo();

    if (response.data.success) {
  setSavedGeneralInfo(null);
  setFormData({ ...initialFormData });
  setIsEditing(false);

  setSuccessMessage(
    response.data.message ||
      "General information deleted successfully."
  );
}
    } catch (error: any) {
      console.error("Delete General Information Error:", error);

      setErrorMessage(
        error.response?.data?.message ||
          "Failed to delete general information."
      );
    } finally {
      setIsDeleting(false);
    }
  };


  return (
    <div className="space-y-6 p-2 sm:p-4">

      {/* Page Header */}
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
      <Building2 className="h-8 w-8 text-white" />
    </div>

    {/* Header text */}
    <div className="relative z-10 min-w-0">
      <span className="mb-2 inline-flex rounded-full border border-[#00A0E3]/10 bg-[#D9EDFF] px-3 py-1 text-[11px] font-medium text-[#204B86] sm:text-xs">
        Mandatory Public Disclosure
      </span>

      <h1 className="text-xl font-bold tracking-tight text-[#204B86] sm:text-2xl">
        General Information
      </h1>

      <p className="mt-1 text-sm text-slate-600">
        Manage and update the school's general information.
      </p>
    </div>

  </div>
</div>

      {/* General Information Form */}
      <Card
  ref={formSectionRef}
  className="rounded-2xl border border-[#D7EAFB] bg-white shadow-sm scroll-mt-6"
>
        <CardContent className="p-5 sm:p-8">

          <div className="mb-7 flex items-center gap-3 border-b border-[#D7EAFB] pb-4">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#EAF4FF]">
              <FileText className="h-5 w-5 text-[#204B86]" />
            </div>

            <div>
              <h2 className="text-lg font-bold text-[#204B86]">
                1. General Information
              </h2>
              <p className="text-sm text-slate-500">
                Enter the required school details below.
              </p>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">

            {/* School Name */}
            <div>
              <label className="mb-2 block text-sm font-semibold text-[#14284B]">
                Name of the School <span className="text-red-500">*</span>
              </label>

              <div className="relative">
                <School className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#00A0E3]" />
                <Input
                  name="schoolName"
                  value={formData.schoolName}
                  onChange={handleChange}
                  placeholder="Enter school name"
                  required
                  className={`${inputClass} pl-10`}
                />
              </div>
            </div>

            {/* Affiliation and School Code */}
            <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
              <div>
                <label className="mb-2 block text-sm font-semibold text-[#14284B]">
                  Affiliation Number <span className="text-red-500">*</span>
                </label>

                <div className="relative">
                  <Hash className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#00A0E3]" />
                  <Input
                    name="affiliationNumber"
                    value={formData.affiliationNumber}
                    onChange={handleChange}
                    placeholder="Enter affiliation number"
                    required
                    className={`${inputClass} pl-10`}
                  />
                </div>
              </div>

              <div>
                <label className="mb-2 block text-sm font-semibold text-[#14284B]">
                  School Code <span className="text-red-500">*</span>
                </label>

                <div className="relative">
                  <Hash className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#00A0E3]" />
                  <Input
                    name="schoolCode"
                    value={formData.schoolCode}
                    onChange={handleChange}
                    placeholder="Enter school code"
                    required
                    className={`${inputClass} pl-10`}
                  />
                </div>
              </div>
            </div>

            {/* Complete Address */}
            <div>
              <label className="mb-2 block text-sm font-semibold text-[#14284B]">
                Complete Address <span className="text-red-500">*</span>
              </label>

              <div className="relative">
                <MapPin className="absolute left-3 top-4 h-4 w-4 text-[#00A0E3]" />
                <textarea
                  name="address"
                  value={formData.address}
                  onChange={handleChange}
                  placeholder="Enter complete school address"
                  rows={3}
                  required
                  className={`${inputClass} h-auto resize-y py-3 pl-10`}
                />
              </div>
            </div>

            {/* Principal Name */}
            <div>
              <label className="mb-2 block text-sm font-semibold text-[#14284B]">
                Principal Name <span className="text-red-500">*</span>
              </label>

              <div className="relative">
                <UserRound className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#00A0E3]" />
                <Input
                  name="principalName"
                  value={formData.principalName}
                  onChange={handleChange}
                  placeholder="Enter principal name"
                  required
                  className={`${inputClass} pl-10`}
                />
              </div>
            </div>

            {/* Principal Qualification */}
            <div>
              <label className="mb-2 block text-sm font-semibold text-[#14284B]">
                Principal Qualification <span className="text-red-500">*</span>
              </label>

              <Input
                name="principalQualification"
                value={formData.principalQualification}
                onChange={handleChange}
                placeholder="Enter principal qualification"
                required
                className={inputClass}
              />
            </div>

            {/* Email */}
            <div>
              <label className="mb-2 block text-sm font-semibold text-[#14284B]">
                School Email ID <span className="text-red-500">*</span>
              </label>

              <div className="relative">
                <Mail className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#00A0E3]" />
                <Input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="Enter school email address"
                  required
                  className={`${inputClass} pl-10`}
                />
              </div>
            </div>

            {/* Contact Details */}
            <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
              <div>
                <label className="mb-2 block text-sm font-semibold text-[#14284B]">
                  Contact Details (Landline)
                </label>

                <div className="relative">
                  <Phone className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#00A0E3]" />
                  <Input
                    type="tel"
                    name="landline"
                    value={formData.landline}
                    onChange={handleChange}
                    placeholder="Enter landline number"
                    className={`${inputClass} pl-10`}
                  />
                </div>
              </div>

              <div>
                <label className="mb-2 block text-sm font-semibold text-[#14284B]">
                  Contact Details (Mobile) <span className="text-red-500">*</span>
                </label>

                <div className="relative">
                  <Phone className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#00A0E3]" />
                  <Input
                    type="tel"
                    name="mobile"
                    value={formData.mobile}
                    onChange={handleChange}
                    placeholder="Enter mobile number"
                    required
                    className={`${inputClass} pl-10`}
                  />
                </div>
              </div>
            </div>

          {errorMessage && (
  <div className="rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm font-medium text-red-700">
    {errorMessage}
  </div>
)}

{successMessage && (
  <div className="rounded-lg border border-green-200 bg-green-50 px-4 py-3 text-sm font-medium text-green-700">
    {successMessage}
  </div>
)}

            {/* Buttons */}
            <div className="flex flex-wrap gap-3 border-t border-[#D7EAFB] pt-5">
       <Button
  type="submit"
  disabled={isSaving || isLoading}
   className="rounded-xl bg-gradient-to-r from-[#00A0E3] to-[#204B86] text-white transition-all hover:bg-[#00A0E3]">
  <Save className="mr-2 h-4 w-4" />

  {isSaving
    ? "Saving..."
    : isEditing
      ? "Update Information"
      : "Save Information"}
</Button>
<Button
  type="button"
  variant="outline"
  onClick={handleReset}
  className="rounded-xl border-[#00A0E3]/40 px-6 text-[#204B86] hover:bg-[#EAF4FF] hover:text-[#00A0E3]"
>
  <RotateCcw className="mr-2 h-4 w-4" />
  Reset
</Button>
            </div>
          </form>
        </CardContent>
      </Card>
      {isLoading && (
  <p className="text-sm font-medium text-[#204B86]">
    Loading general information...
  </p>
)}
     
    
{/* Added General Information Table */}
<Card className="rounded-3xl border border-[#D7E3F0] shadow-sm">
  <CardContent className="p-0">

    {/* Table Heading */}
    <div className="border-b border-[#D7EAFB] bg-[#EAF4FF] p-6">
      <h2 className="text-2xl font-bold text-[#204B86]">
        Added General Information
      </h2>

      <p className="mt-1 text-sm text-[#58769A]">
        View and manage saved school information.
      </p>
    </div>

    {/* Table */}
    <div className="overflow-x-auto">
      <table className="w-full min-w-[1200px] border-collapse text-left">

        <thead>
          <tr className="border-b border-[#D7EAFB] bg-[#F0F8FF]">

            <th className="px-6 py-4 font-semibold text-[#204B86]">
              SCHOOL NAME
            </th>

            <th className="px-6 py-4 font-semibold text-[#204B86]">
              AFFILIATION NUMBER
            </th>

            <th className="px-6 py-4 font-semibold text-[#204B86]">
              SCHOOL CODE
            </th>

            <th className="px-6 py-4 font-semibold text-[#204B86]">
              PRINCIPAL NAME
            </th>

          

            <th className="px-6 py-4 font-semibold text-[#204B86]">
              ACTION
            </th>

          </tr>
        </thead>

        <tbody>

          {isLoading ? (
            <tr>
              <td colSpan={7} className="py-12 text-center text-[#58769A]">
                Loading general information...
              </td>
            </tr>
          ) : savedGeneralInfo ? (

            <tr
              key={savedGeneralInfo.id}
              className="border-b transition-colors hover:bg-[#F0F8FF]"
            >

              <td className="px-6 py-4 font-medium text-[#14284B]">
                {savedGeneralInfo.school_name}
              </td>

              <td className="px-6 py-4 text-[#14284B]">
                {savedGeneralInfo.affiliation_number}
              </td>

              <td className="px-6 py-4 text-[#14284B]">
                {savedGeneralInfo.school_code}
              </td>

              <td className="px-6 py-4 text-[#14284B]">
                {savedGeneralInfo.principal_name}
              </td>


             <td className="px-6 py-4">
  <div className="flex items-center gap-2">

    {/* Edit */}
   <Button
  type="button"
  variant="outline"
  className="border-[#00A0E3]/40 text-[#204B86] hover:bg-[#EAF4FF] hover:text-[#00A0E3]"
onClick={() => {
  if (!savedGeneralInfo) return;

  setFormData({
    schoolName: savedGeneralInfo.school_name || "",
    affiliationNumber: savedGeneralInfo.affiliation_number || "",
    schoolCode: savedGeneralInfo.school_code || "",
    address: savedGeneralInfo.address || "",
    principalName: savedGeneralInfo.principal_name || "",
    principalQualification:
      savedGeneralInfo.principal_qualification || "",
    email: savedGeneralInfo.email || "",
    landline: savedGeneralInfo.landline || "",
    mobile: savedGeneralInfo.mobile || "",
  });

  setIsEditing(true);
  setSuccessMessage("");
  setErrorMessage("");

  formSectionRef.current?.scrollIntoView({
    behavior: "smooth",
    block: "start",
  });
}}
>
  <Pencil className="mr-2 h-4 w-4" />
  Edit
</Button>

    {/* Delete */}
    <Button
      type="button"
      variant="outline"
      disabled={isDeleting}
      className="border-red-300 text-red-600 hover:bg-red-50 hover:text-red-700"
      onClick={handleDelete}
    >
      <Trash2 className="mr-2 h-4 w-4" />
      {isDeleting ? "Deleting..." : "Delete"}
    </Button>

  </div>
</td>
            </tr>

          ) : (

            <tr>
              <td
                colSpan={7}
                className="h-36 px-6 py-8 text-center text-base text-[#58769A]"
              >
                No general information added yet.
              </td>
            </tr>

          )}

        </tbody>
      </table>
    </div>

  </CardContent>
</Card>


    </div>
  );
};

export default GeneralInfo;
