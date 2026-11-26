import { useEffect, useRef, useState } from "react";
import {Video, Save, RotateCcw, PencilLine,Trash2,} from "lucide-react";

import {getVideos,saveVideo,updateVideo,deleteVideo,} from "@/services/videoApi";
import { Button } from "@/components/ui/button";
import {Card,CardContent,} from "@/components/ui/card";

export default function VideoSection() {
  const videoPageRef = useRef<HTMLDivElement>(null);
  const [formData, setFormData] = useState({
    status: "Active",
    video: "",
  });

  const [videos, setVideos] = useState<any[]>([]);

  const [editingId, setEditingId] =
    useState<number | null>(null);

  // ================= GET =================

  const fetchVideos = async () => {

    try {

      const res = await getVideos();

      setVideos(res.data);

    } catch (error) {

      console.error(error);

    }

  };

  useEffect(() => {

    fetchVideos();

  }, []);

  // ================= SAVE / UPDATE =================

  const handleSubmit = async (
    e: React.FormEvent
  ) => {

    e.preventDefault();

    if (!formData.video.trim()) {

      alert("Please enter YouTube link.");

      return;
    }

    try {

      if (editingId) {

        await updateVideo(
          String(editingId),
          {
            status: formData.status,
            video: formData.video,
          }
        );

        alert(
          "YouTube Video Updated Successfully"
        );

      } else {

        await saveVideo({
          status: formData.status,
          video: formData.video,
        });

        alert(
          "YouTube Video Saved Successfully"
        );
      }

      await fetchVideos();

      handleReset();

    } catch (error: any) {

      console.error(error);

      alert(
        error.response?.data?.message ||
        "Something went wrong"
      );

    }

  };

  // ================= RESET =================

  const handleReset = () => {

    setEditingId(null);

    setFormData({
      status: "Active",
      video: "",
    });

  };

  // ================= EDIT =================

  const handleEdit = (
    item: any
  ) => {

    setEditingId(item.id);

    setFormData({
      status: item.status,
      video: item.video,
    });

    setTimeout(() => {
  videoPageRef.current?.scrollIntoView({
    behavior: "smooth",
    block: "start",
  });
}, 100);

  };

  // ================= DELETE =================

  const handleDelete = async (
    id: number
  ) => {

    const confirmDelete =
      window.confirm(
        "Are you sure you want to delete this YouTube video?"
      );

    if (!confirmDelete) {
      return;
    }

    try {

      await deleteVideo(
        String(id)
      );

      await fetchVideos();

      alert(
        "YouTube Video Deleted Successfully"
      );

    } catch (error) {

      console.error(error);

      alert(
        "Delete Failed"
      );

    }

  };

  return (

   <div ref={videoPageRef}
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
      <Video className="h-8 w-8 text-white" />
    </div>

    <div className="min-w-0">
      <span className="mb-2 inline-flex rounded-full border border-[#00A0E3]/10 bg-[#D9EDFF] px-3 py-1 text-[11px] font-medium text-[#204B86] sm:text-xs">
        Admin Video Management
      </span>

      <h1 className="text-xl font-bold tracking-tight text-[#204B86] sm:text-2xl">
        Video Section
      </h1>

      <p className="mt-1 text-sm text-slate-600">
        Add and manage YouTube videos.
      </p>
    </div>
  </div>
</div>

      {/* ================= FORM ================= */}

      <Card className="rounded-3xl">

        <CardContent className="p-8">

          <form
            onSubmit={handleSubmit}
            className="space-y-6"
          >

            {/* YouTube Link */}

            <div>

              <label className="mb-3 block text-sm font-medium">

                YouTube Video Link

              </label>

             <div className="relative">
 <Video
  className="absolute left-4 top-1/2 -translate-y-1/2 text-[#00A0E3]"
  size={22}
/>

  <input
    type="url"
    value={formData.video}
    onChange={(e) =>
      setFormData({
        ...formData,
        video: e.target.value,
      })
    }
    placeholder="https://www.youtube.com/watch?v=XXXXXXXXXXX"
className="w-full rounded-xl border border-gray-300 bg-white py-3 pl-12 pr-4 text-sm text-slate-800 outline-none transition-all placeholder:text-slate-400 focus:border-[#00A0E3] focus:ring-2 focus:ring-[#00A0E3]/10" />
</div>

              <p className="mt-2 text-xs text-slate-500">

                Enter a YouTube video URL.

              </p>

            </div>


            {/* Preview */}

            {formData.video && (

              <div>

                <label className="mb-3 block text-sm font-medium">

                  Preview

                </label>

                <div className="overflow-hidden rounded-2xl bg-black">

                  <iframe
                    className="h-[300px] w-full md:h-[400px]"
                    src={formData.video
                      .replace(
                        "watch?v=",
                        "embed/"
                      )
                      .replace(
                        "youtu.be/",
                        "www.youtube.com/embed/"
                      )
                    }
                    title="YouTube Preview"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                    allowFullScreen
                  />

                </div>

              </div>

            )}


            {/* Status */}

            <div>

              <label className="mb-2 block text-sm font-medium">

                Status

              </label>

              <select
                value={formData.status}
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    status: e.target.value,
                  })
                }
                className="w-full rounded-lg border border-gray-300 bg-white px-4 py-3 text-sm text-slate-800 outline-none transition-all focus:border-[#00A0E3] focus:ring-2 focus:ring-[#00A0E3]/10"         >

                <option value="Active">
                  Active
                </option>

                <option value="Inactive">
                  Inactive
                </option>

              </select>

            </div>


            {/* Buttons */}

            <div className="flex gap-4">

          <Button
  type="submit"
  className="rounded-xl bg-gradient-to-r from-[#00A0E3] to-[#204B86] text-white transition-all hover:bg-[#00A0E3]"
>
  <Save className="mr-2 h-4 w-4" />
  {editingId ? "Update Video" : "Save Video"}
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


      {/* ================= TABLE ================= */}

      <Card className="rounded-3xl">

        <CardContent className="p-0">

          <div className="border-b p-6">

            <h2 className="text-2xl font-bold">

              YouTube Videos

            </h2>

            <p className="mt-1 text-sm text-slate-500">

              View and manage YouTube videos.

            </p>

          </div>


          <div className="overflow-x-auto">

            <table className="w-full">

              <thead>

              <tr className="border-b border-[#D7EAFB] bg-[#F0F8FF] text-[#204B86]">

                  <th className="px-6 py-4 text-left">
                    YouTube Video
                  </th>

                  <th className="px-6 py-4 text-left">
                    Status
                  </th>

                  <th className="px-6 py-4 text-left">
                    Action
                  </th>

                </tr>

              </thead>


              <tbody>

                {videos.length > 0 ? (

                  videos.map(
                    (item: any) => (

                      <tr
                        key={item.id}
                       className="border-b border-[#E5F0FA] transition-colors hover:bg-[#F0F8FF]"
                      >

                        {/* YouTube Preview */}

                        <td className="px-6 py-4">

                          <div className="w-64 overflow-hidden rounded-lg">

                            <iframe
                              className="h-36 w-full"
                              src={item.video
                                .replace(
                                  "watch?v=",
                                  "embed/"
                                )
                                .replace(
                                  "youtu.be/",
                                  "www.youtube.com/embed/"
                                )
                              }
                              title="YouTube Video"
                              allowFullScreen
                            />

                          </div>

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


                        {/* Actions */}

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
                              className="border-red-300 text-red-600"
                              onClick={() =>
                                handleDelete(
                                  item.id
                                )
                              }
                            >

                              <Trash2 className="mr-2 h-4 w-4" />

                              Delete

                            </Button>

                          </div>

                        </td>

                      </tr>

                    )
                  )

                ) : (

                  <tr>

                    <td
                      colSpan={3}
                      className="py-10 text-center text-slate-500"
                    >

                      No YouTube Videos Found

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
}