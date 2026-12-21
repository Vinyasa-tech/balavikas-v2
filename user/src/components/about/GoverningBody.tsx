
import { motion } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";
import { X, Users } from "lucide-react";
import { useEffect, useMemo, useState } from "react";

import { getGoverningBody } from "@/services/governingBodyApi";
import { API_BASE_URL } from "@/config/constants";

interface GoverningMember {
  id: number;
  name: string;
  role: string;
  content: string;
  photo: string;
  department_id: number;
  department_name: string;
}

export default function GoverningBodyPage() {
  const [selectedMember, setSelectedMember] =
    useState<GoverningMember | null>(null);

  const [members, setMembers] = useState<GoverningMember[]>([]);
  const [loading, setLoading] = useState(true);

  // ================= FETCH MEMBERS =================

  const fetchMembers = async () => {
    try {
      setLoading(true);

      const res = await getGoverningBody();

      setMembers(
        Array.isArray(res.data) ? res.data : []
      );
    } catch (error) {
      console.error("Failed to fetch governing body members:", error);
      setMembers([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchMembers();
  }, []);

  // ================= GROUP MEMBERS BY DEPARTMENT =================

  const departmentGroups = useMemo(() => {
    const groups = new Map<
      string,
      {
        departmentId: number | string;
        departmentName: string;
        members: GoverningMember[];
      }
    >();

    members.forEach((member) => {
      const departmentName =
        member.department_name?.trim() || "Other Departments";

      const departmentId =
        member.department_id ?? "other";

      const key = String(departmentId);

      if (!groups.has(key)) {
        groups.set(key, {
          departmentId,
          departmentName,
          members: [],
        });
      }

      groups.get(key)?.members.push(member);
    });

    return Array.from(groups.values());
  }, [members]);

  // ================= IMAGE URL =================

  const getImageUrl = (photo: string) => {
    return photo
      ? `${API_BASE_URL}/files/${encodeURIComponent(photo)}`
      : "https://via.placeholder.com/300x300?text=No+Image";
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 via-white to-orange-100 px-4 pb-12 pt-4 sm:px-6 md:px-12 lg:px-16">

      {/* ================= MAIN HEADING ================= */}

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="mb-10 text-center"
      >
        <span className="mb-2 inline-flex items-center gap-2 rounded-full bg-[#E5F2FF] px-4 py-1.5 text-sm font-semibold text-[#204B86]">
          <Users size={16} />
          Our Team
        </span>

        <h1 className="text-2xl font-bold text-[#204B86] sm:text-3xl md:text-4xl">
          Faculty Members
        </h1>

        <div className="mx-auto mt-3 h-1 w-20 rounded-full bg-gradient-to-r from-[#00A0E3] to-[#204B86]" />

        <p className="mx-auto mt-4 max-w-2xl text-sm leading-6 text-slate-600 sm:text-base">
          Meet our dedicated faculty and governing body members
          who contribute to the growth and development of our institution.
        </p>
      </motion.div>

      {/* ================= DEPARTMENT-WISE MEMBERS ================= */}

      {loading ? (
        <div className="py-16 text-center">
          <div className="mx-auto h-10 w-10 animate-spin rounded-full border-4 border-[#D7EAFB] border-t-[#204B86]" />
          <p className="mt-4 text-sm text-slate-500">
            Loading faculty members...
          </p>
        </div>
      ) : departmentGroups.length > 0 ? (
        <div className="space-y-14">

          {departmentGroups.map((department, departmentIndex) => (
            <motion.section
              key={department.departmentId}
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="scroll-mt-24"
            >

              {/* Department Heading */}

              <div className="mb-6 flex flex-col items-center justify-center text-center">

               

                <h2 className="text-xl font-bold text-[#204B86] sm:text-2xl md:text-3xl">
                  {department.departmentName}
                </h2>

                <div className="mt-3 h-1 w-20 rounded-full bg-gradient-to-r from-[#00A0E3] to-[#204B86]" />

              </div>

              {/* Department Member Cards */}
<div className="grid grid-cols-2 items-start gap-4 sm:grid-cols-2 sm:gap-5 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5">
                {department.members.map((member, index) => (
                  <motion.div
                    key={member.id}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{
                      delay: index * 0.06,
                      duration: 0.4,
                    }}
                  className="h-auto"
                  >
             <Card className="group relative overflow-hidden rounded-xl border border-[#D7EAFB] bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg">
                      {/* Background Design */}

                      <div className="absolute inset-x-0 top-0 h-[90px] overflow-hidden bg-gradient-to-br from-[#DDF0FF] via-[#C9E8FF] to-[#EAF6FF]">
                        <div className="absolute -right-5 -top-10 h-28 w-28 rounded-full bg-white/60" />
                        <div className="absolute -left-10 top-10 h-20 w-40 rotate-[-15deg] rounded-full bg-white/50" />
                        <div className="absolute -right-8 top-12 h-16 w-32 rotate-[-15deg] rounded-full bg-[#A9D9FA]/40" />
                      </div>

                 <CardContent className="relative z-10 flex flex-col items-center px-3 pb-3 pt-3 text-center sm:px-4">
                        {/* Member Photo */}

                        <div className="relative z-10 -mt-5 mb-3 h-28 w-28 overflow-hidden rounded-full border-[4px] border-white bg-white shadow-lg sm:h-36 sm:w-36">
                          <img
                            src={getImageUrl(member.photo)}
                            alt={member.name}
                            loading="lazy"
                            decoding="async"
                            className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
                            onError={(e) => {
                              e.currentTarget.src =
                                "https://via.placeholder.com/300x300?text=No+Image";
                            }}
                          />
                        </div>

                        {/* Member Name */}

                       <h3 className="flex h-10 items-center justify-center text-sm font-bold leading-5 text-[#204B86] sm:text-base">
                        
                          {member.name}
                        </h3>

                        {/* Role */}

                        <div className="mt-1">
                          <span className="inline-flex max-w-full items-center justify-center rounded-full bg-[#E5F2FF] px-3 py-1.5 text-[10px] font-semibold text-[#204B86] sm:text-xs">
                            {member.role}
                          </span>
                        </div>
{/* DESCRIPTION */}

<div className="mt-1 flex min-h-[40px] w-full items-start justify-center px-1">
  <p className="line-clamp-2 text-center text-xs leading-5 text-slate-600">
    {member.content || "No description available."}
  </p>
</div>

{/* ACCENT LINE */}

<div className="mt-2 h-[3px] w-12 shrink-0 rounded-full bg-gradient-to-r from-[#00A0E3] to-[#204B86]" />

{/* READ MORE */}

{member.content && (
  <button
    type="button"
    onClick={() => setSelectedMember(member)}
    className="mt-2 whitespace-nowrap text-xs font-semibold text-[#00A0E3] transition hover:text-[#204B86] sm:text-sm"
  >
    Read More
  </button>
)}

                      </CardContent>
                    </Card>
                  </motion.div>
                ))}

              </div>
            </motion.section>
          ))}

        </div>
      ) : (
        <div className="py-16 text-center">
          <Users
            size={45}
            className="mx-auto mb-4 text-slate-300"
          />

          <p className="text-base font-semibold text-slate-500">
            No faculty members available.
          </p>
        </div>
      )}

      {/* ================= VISION SECTION ================= */}

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="mx-auto mt-20 max-w-3xl text-center"
      >
        <h2 className="mb-4 text-2xl font-bold text-gray-800">
          Vision & Leadership
        </h2>

        <p className="leading-7 text-gray-600">
          Our governing body ensures continuous innovation,
          strong academic foundations, and a future-ready
          environment for students to thrive.
        </p>
      </motion.div>

      {/* ================= MEMBER DETAILS POPUP ================= */}

      {selectedMember && (
        <div
          className="fixed inset-0 z-[9999] flex items-center justify-center bg-black/60 px-4 py-6 backdrop-blur-sm"
          onClick={() => setSelectedMember(null)}
        >
          <div
            className="relative max-h-[90vh] w-full max-w-xl overflow-y-auto rounded-3xl bg-white p-5 shadow-2xl sm:p-7"
            onClick={(e) => e.stopPropagation()}
          >

            {/* Close Button */}

            <button
              type="button"
              onClick={() => setSelectedMember(null)}
              aria-label="Close member details"
              className="absolute right-4 top-4 z-10 flex h-10 w-10 items-center justify-center rounded-full bg-[#E5F2FF] text-[#204B86] transition hover:bg-[#204B86] hover:text-white"
            >
              <X size={20} />
            </button>

            {/* Member Image */}

            <div className="mx-auto mt-5 h-[220px] w-[220px] overflow-hidden rounded-2xl border-4 border-[#E5F2FF] bg-white shadow-md sm:h-[270px] sm:w-[270px]">
              <img
                src={getImageUrl(selectedMember.photo)}
                alt={selectedMember.name}
                className="h-full w-full object-cover object-top"
                onError={(e) => {
                  e.currentTarget.src =
                    "https://via.placeholder.com/600x400?text=No+Image";
                }}
              />
            </div>

            {/* Member Details */}

            <h2 className="mt-5 text-center text-2xl font-bold text-[#204B86]">
              {selectedMember.name}
            </h2>

            <p className="mt-2 text-center font-semibold text-[#00A0E3]">
              {selectedMember.role}
            </p>

            {/* Department */}

            <p className="mt-2 text-center text-sm font-medium text-slate-500">
              {selectedMember.department_name}
            </p>

            {/* Description */}

            <div className="mt-5 border-t border-slate-100 pt-4">
              <p className="text-justify text-sm leading-7 text-gray-600 sm:text-base">
                {selectedMember.content}
              </p>
            </div>

          </div>
        </div>
      )}

    </div>
  );
}
