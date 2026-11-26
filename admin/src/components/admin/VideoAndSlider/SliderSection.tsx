import { useRef, useState, useEffect } from "react";

import {
  Images,
  Save,
  RotateCcw,
    Trash2,
   PencilLine,
  Image as ImageIcon,
} from "lucide-react";
import imageCompression from "browser-image-compression";
import {
  getSliderImages,
  saveSliderImage,
  updateSliderImage,
  deleteSliderImage,
} from "@/services/sliderApi";
import Pagination from "@/components/admin/pagination/Pagination";
import { API_BASE_URL } from "@/config/constants";

import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

export default function SliderSection() {
  const imageRef = useRef<HTMLInputElement>(null);
  const sliderPageRef = useRef<HTMLDivElement>(null);

  const [formData, setFormData] = useState({
    status: "Active",
    image: null as File | null,
  });

  const [preview, setPreview] = useState("");

  const [sliders, setSliders] = useState<any[]>([]);

  const [currentPage, setCurrentPage] = useState(1);

const slidersPerPage = 10;

const totalPages = Math.ceil(sliders.length / slidersPerPage);

const startIndex = (currentPage - 1) * slidersPerPage;

const currentSliders = sliders.slice(
  startIndex,
  startIndex + slidersPerPage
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

  const [editingId, setEditingId] =
    useState<string | null>(null);

  const [oldImage, setOldImage] =
    useState("");

  // ================= FETCH =================

  const fetchSliders = async () => {

    try {

      const res =
        await getSliderImages();

      setSliders(res.data);

    } catch (error) {

      console.log(error);

    }

  };

  useEffect(() => {

    fetchSliders();

  }, []);

  // ================= IMAGE =================

const handleImage = async (
  e: React.ChangeEvent<HTMLInputElement>
) => {
  const file = e.target.files?.[0];

  if (!file) return;

  let finalFile = file;

  // Compress only if image is larger than 200KB
  if (file.size > 200 * 1024) {
    try {
      const originalSize = file.size;

      const options = {
        maxSizeMB: 0.2, // Target around 200KB
        maxWidthOrHeight: 1200,
        useWebWorker: true,
      };

      finalFile = await imageCompression(
        file,
        options
      );

      alert(
        `Image compressed successfully!\n\n` +
        `Original size: ${Math.round(
          originalSize / 1024
        )} KB\n` +
        `Compressed size: ${Math.round(
          finalFile.size / 1024
        )} KB`
      );
    } catch (error) {
      console.error(
        "Image compression failed:",
        error
      );

      alert("Failed to compress image");
      return;
    }
  } else {
    alert(
      `Image size is already below 200 KB.\n\n` +
      `Image size: ${Math.round(
        file.size / 1024
      )} KB`
    );
  }

  // Store compressed image
  setFormData({
    ...formData,
    image: finalFile,
  });

  // Show compressed image preview
  setPreview(
    URL.createObjectURL(finalFile)
  );
};

  // ================= SAVE / UPDATE =================

  const handleSubmit = async (
    e: React.FormEvent
  ) => {

    e.preventDefault();

    const data =
      new FormData();

    data.append(
      "status",
      formData.status
    );

    if (formData.image) {

      data.append(
        "image",
        formData.image
      );

    }

    if (editingId) {

      data.append(
        "oldImage",
        oldImage
      );

    }

    try {

      if (editingId) {

        await updateSliderImage(
          editingId,
          data
        );

        alert(
          "Slider Updated Successfully"
        );

      } else {

        await saveSliderImage(
          data
        );

        alert(
          "Slider Saved Successfully"
        );

      }

      await fetchSliders();

      setFormData({

        status: "Active",

        image: null,

      });

      setPreview("");

      setEditingId(null);

      setOldImage("");

    } catch (error) {

      console.log(error);

      alert(
        "Operation Failed"
      );

    }

  };
  // ================= EDIT =================

const handleEdit = (
  item: any
) => {

  setFormData({

    status: item.status,

    image: null,

  });

  setEditingId(
    String(item.id)
  );

  setOldImage(
    item.slider_image
  );

  setPreview(
    `${API_BASE_URL}/files/${encodeURIComponent(
      item.slider_image
    )}`
  );

 setTimeout(() => {
  sliderPageRef.current?.scrollIntoView({
    behavior: "smooth",
    block: "start",
  });
}, 100);

};

// ================= DELETE =================

const handleDelete = async (
  id: number
) => {

  if (
    !window.confirm(
      "Delete this slider?"
    )
  ) {
    return;
  }

  try {

    await deleteSliderImage(
      String(id)
    );

    alert(
      "Slider Deleted Successfully"
    );

    await fetchSliders();

    if (
      editingId === String(id)
    ) {

      handleReset();

    }

  } catch (error) {

    console.log(error);

    alert(
      "Delete Failed"
    );

  }

};

// ================= RESET =================

const handleReset = () => {

  setFormData({

    status: "Active",

    image: null,

  });

  setPreview("");

  setEditingId(null);

  setOldImage("");

  if (imageRef.current) {

    imageRef.current.value = "";

  }

};

  return (
  <div ref={sliderPageRef}
  className="space-y-8"
>

{/* ================= HEADER ================= */}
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
  <div className="relative flex min-h-[132px] items-center gap-4 p-5 sm:p-6">
    {/* Left accent */}
    <div className="absolute bottom-5 left-0 top-5 w-1.5 rounded-r-full bg-gradient-to-b from-[#00A0E3] to-[#204B86]" />

    {/* Header icon */}
    <div className="ml-1 flex h-16 w-16 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-[#00A0E3] to-[#204B86] shadow-md shadow-[#204B86]/20">
      <Images className="h-8 w-8 text-white" />
    </div>

    <div className="min-w-0">
      <span className="mb-2 inline-flex rounded-full border border-[#00A0E3]/10 bg-[#D9EDFF] px-3 py-1 text-[11px] font-medium text-[#204B86] sm:text-xs">
        Admin Slider Management
      </span>

      <h1 className="text-xl font-bold tracking-tight text-[#204B86] sm:text-2xl">
        Slider Section
      </h1>

      <p className="mt-1 text-sm text-slate-600">
        Upload and manage homepage slider images.
      </p>
    </div>
  </div>
</div>

      {/* ================= FORM ================= */}

<Card className="rounded-3xl border border-[#D7EAFB] bg-white shadow-sm">

  <CardContent className="p-8">

    <form
      onSubmit={handleSubmit}
      className="space-y-6"
    >

      {/* Upload Image */}

      <div>

        <label className="mb-3 block text-sm font-medium">

          Upload Image

        </label>

        <div
          onClick={() => imageRef.current?.click()}
          className="cursor-pointer rounded-2xl border-2 border-dashed border-[#00A0E3] bg-[#EAF4FF] p-10 text-center transition hover:bg-[#DCEEFF]"       >

          {preview ? (

            <img
              src={preview}
              alt="Preview"
              className="mx-auto h-60 rounded-xl object-cover"
            />

          ) : (

            <>
<ImageIcon className="mx-auto mb-4 h-12 w-12 text-[#00A0E3]" />
              <p className="text-lg font-semibold">

                Click to Upload Image

              </p>

              <p className="text-sm text-slate-500">

                JPG, PNG, JPEG

              </p>

            </>

          )}

        </div>

        <input
          hidden
          ref={imageRef}
          type="file"
          accept="image/*"
          onChange={handleImage}
        />

      </div>

      {/* Existing Image */}

      {editingId && oldImage && !formData.image && (

        <div>

          <label className="mb-2 block text-sm font-medium">

            Existing Image

          </label>

          <img
            src={`${API_BASE_URL}/files/${encodeURIComponent(
              oldImage
            )}`}
            alt="Slider"
            className="h-28 w-44 rounded-lg border object-cover"
          />

        </div>

      )}

      {/* Status */}

      <div>

        <label className="mb-2 block text-sm font-medium">

          Status

        </label>

     <select
  className="w-full rounded-lg border border-gray-300 bg-white px-4 py-3 text-sm text-[#14284B] outline-none transition focus:border-[#00A0E3] focus:ring-2 focus:ring-[#00A0E3]/10"
  value={formData.status}
  onChange={(e) =>
    setFormData({
      ...formData,
      status: e.target.value,
    })
  }
>

          <option value="Active">

            Active

          </option>

          <option value="Inactive">

            Inactive

          </option>

        </select>

      </div>
<div className="flex flex-wrap gap-4">
  <Button
    type="submit"
    className="rounded-xl bg-gradient-to-r from-[#00A0E3] to-[#204B86] text-white transition-all hover:bg-[#00A0E3]"
  >
    <Save className="mr-2 h-4 w-4" />
    {editingId ? "Update Slider" : "Save Slider"}
  </Button>

  <Button
    type="button"
    variant="outline"
    onClick={handleReset}
    className="rounded-xl border-[#00A0E3]/40 text-[#204B86] transition-all hover:bg-[#EAF4FF] hover:text-[#00A0E3]"
  >
    <RotateCcw className="mr-2 h-4 w-4" />
    Reset
  </Button>
</div>

    </form>

  </CardContent>

</Card>

      {/* Table */}
      {/* ================= TABLE ================= */}

<Card className="rounded-3xl">

  <CardContent className="p-0">

    <div className="border-b p-6">

      <h2 className="text-2xl font-bold">
        Slider Images
      </h2>

      <p className="mt-1 text-sm text-slate-500">
        View and manage uploaded slider images.
      </p>

    </div>

    <div className="overflow-x-auto">

      <table className="w-full">

        <thead>

        <tr className="border-b border-[#D7EAFB] bg-[#F0F8FF] text-[#204B86]">

            <th className="px-6 py-4 text-left">
              IMAGE
            </th>

            <th className="px-6 py-4 text-left">
              STATUS
            </th>

            <th className="px-6 py-4 text-left">
              ACTION
            </th>

          </tr>

        </thead>

        <tbody>

        {sliders.length > 0 ? (
  currentSliders.map((item: any) => (
              <tr
                key={item.id}
              className="border-b border-[#E5F0FA] transition-colors hover:bg-[#F0F8FF]"
              >

                {/* Image */}

                <td className="px-6 py-4">

                  <img
                    src={`${API_BASE_URL}/files/${encodeURIComponent(
                      item.slider_image
                    )}`}
                    alt="Slider"
                    className="h-20 w-36 rounded-lg border object-cover"
                    onError={(e) => {
                      e.currentTarget.src =
                        "https://placehold.co/600x400?text=No+Image";
                    }}
                  />

                </td>

                {/* Status */}

                <td className="px-6 py-4">

                  <span
                    className={`rounded-full px-3 py-1 text-xs font-semibold ${
                      item.status === "Active"
                        ? "bg-green-100 text-green-700"
                        : "bg-red-100 text-red-700"
                    }`}
                  >

                    {item.status}

                  </span>

                </td>

                {/* Action */}

                <td className="px-6 py-4">

                  <div className="flex gap-3">

                    <Button
                      type="button"
                      variant="outline"
                     className="border-[#00A0E3]/40 text-[#204B86] hover:bg-[#EAF4FF] hover:text-[#00A0E3]"
                      onClick={() =>
                        handleEdit(item)
                      }
                    >

                      <PencilLine className="mr-2 h-4 w-4" />

                      Edit

                    </Button>

                    <Button
                      type="button"
                      variant="outline"
                      className="border-red-300 text-red-600 hover:bg-red-50"
                      onClick={() =>
                        handleDelete(item.id)
                      }
                    >

                      <Trash2 className="mr-2 h-4 w-4" />

                      Delete

                    </Button>

                  </div>

                </td>

              </tr>

            ))

          ) : (

            <tr>

              <td
                colSpan={3}
                className="py-8 text-center text-slate-500"
              >

                No Slider Images Found

              </td>

            </tr>

          )}

        </tbody>

          </table>
    </div>

    {/* Pagination */}
    <div className="border-t border-slate-200 px-6 py-4">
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
}