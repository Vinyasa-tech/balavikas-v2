
import { useState, useEffect } from "react";
import type { FormEvent, ReactNode } from "react";
import {
  UserRound,
  GraduationCap,
  School,
  CheckCircle,
  ChevronLeft,
  ChevronRight,
  Send,
} from "lucide-react";
import { saveApplication } from "@/services/applicationApi";
import {
  getClasses,
} from "@/services/classApi";
type FormData = {
  studentName: string;
  fatherName: string;
  motherName: string;
  guardianName: string;
  dob: string;
  gender: string;
  bloodGroup: string;
  contactNumber: string;
  phoneNumber: string;
  motherTongue: string;
  admissionClass: string;
  previousSchoolAffiliation: string;
  previousSchoolName: string;
  satsNumber: string;
  hostelFacility: string;
  schoolBusFacility: string;
  ksrtcBusPass: string;
};

const initialForm: FormData = {
  studentName: "",
  fatherName: "",
  motherName: "",
  guardianName: "",
  dob: "",
  gender: "",
  bloodGroup: "",
  contactNumber: "",
  phoneNumber: "",
  motherTongue: "",
  admissionClass: "",
  previousSchoolAffiliation: "",
  previousSchoolName: "",
  satsNumber: "",
  hostelFacility: "Not Required",
  schoolBusFacility: "Not Required",
  ksrtcBusPass: "Not Required",
};

const steps = [
  { title: "Student Details", subtitle: "Basic information", icon: UserRound },
  {
    title: "Previous School Details",
    subtitle: "School information",
    icon: School,
  },
  {
    title: "Admission Details",
    subtitle: "Class & facilities",
    icon: GraduationCap,
  },

  {
    title: "Review & Submit",
    subtitle: "Confirm and submit",
    icon: CheckCircle,
  },
];



const inputClass =
  "w-full min-w-0 rounded-md border border-slate-200 bg-white px-3 py-2.5 text-sm text-slate-800 outline-none transition placeholder:text-slate-400 focus:border-[#00A0E3] focus:ring-2 focus:ring-[#00A0E3]/15";

function Field({
  label,
  children,
  required = false,
}: {
  label: string;
  children: ReactNode;
  required?: boolean;
}) {
  return (
    <div className="min-w-0">
      <label className="mb-1.5 block text-sm font-semibold text-[#173765]">
        {label}
        {required && <span className="ml-1 text-red-600">*</span>}
      </label>
      {children}
    </div>
  );
}

interface ClassItem {
  id: number;
  class_name: string;
}

export default function ApplicationForm() {
  const [form, setForm] = useState<FormData>(initialForm);
  const [step, setStep] = useState(0);
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const [classes, setClasses] = useState<ClassItem[]>([]);
const [classesLoading, setClassesLoading] = useState(false);
  const updateField = (key: keyof FormData, value: string) => {
    setForm((previous) => ({ ...previous, [key]: value }));
  };

  useEffect(() => {
  const fetchClasses = async () => {
    try {
      setClassesLoading(true);

      const response = await getClasses();

      setClasses(
        Array.isArray(response.data)
          ? response.data
          : []
      );
    } catch (error) {
      console.error("Error fetching admission classes:", error);
      setClasses([]);
    } finally {
      setClassesLoading(false);
    }
  };

  fetchClasses();
}, []);

  const next = () => {
    setError("");

    if (step === 0) {
      if (
        !form.studentName.trim() ||
        !form.fatherName.trim() ||
        !form.motherName.trim() ||
        !form.dob ||
        !form.gender ||
        !form.contactNumber.trim() ||
        !form.motherTongue
      ) {
        setError("Please complete all required student details.");
        return;
      }

      if (!/^[0-9]{10}$/.test(form.contactNumber)) {
        setError("Contact number must contain exactly 10 digits.");
        return;
      }
    }

    if (step === 2 && !form.admissionClass) {
      setError("Please select the class for admission.");
      return;
    }

    setStep((previous) => Math.min(previous + 1, steps.length - 1));
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const previous = () => {
    setError("");
    setStep((current) => Math.max(current - 1, 0));
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError("");

    if (!form.admissionClass) {
      setStep(2);
      setError("Please select the class for admission.");
      return;
    }

    setLoading(true);

    try {
      // Ensure your backend supports these school admission fields.
      await saveApplication(form as any);
      setSubmitted(true);
      window.scrollTo({ top: 0, behavior: "smooth" });
    } catch (err: any) {
      setError(
        err?.response?.data?.message ||
          "Unable to submit your application. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  if (submitted) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#F0F7FF] p-5">
        <div className="w-full max-w-lg rounded-2xl border border-blue-100 bg-white p-8 text-center shadow-lg">
          <CheckCircle className="mx-auto mb-4 h-16 w-16 text-green-600" />
          <h2 className="text-2xl font-bold text-[#204B86]">
            Application Submitted!
          </h2>
          <p className="mt-3 text-sm leading-6 text-slate-600">
            Thank you for applying to Balavikasa English Medium School.
          </p>
          <button
            type="button"
            onClick={() => {
              setForm(initialForm);
              setStep(0);
              setSubmitted(false);
            }}
            className="mt-6 rounded-lg bg-[#00A0E3] px-6 py-3 text-sm font-semibold text-white hover:bg-[#0087C2]"
          >
            Submit Another Application
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#F0F7FF] text-slate-800">
      {/* Form area */}
      <main className="mx-auto min-h-screen w-full max-w-7xl p-3 sm:p-5 lg:p-8">
        {/* Horizontal Step Indicator */}
        <div className="mb-4 rounded-xl bg-[#204B86] px-3 py-4 text-white shadow-sm sm:px-6 sm:py-5">
          <div className="grid grid-cols-4 gap-2 sm:gap-4">
            {steps.map((item, index) => {
              const Icon = item.icon;
              const active = index === step;
              const completed = index < step;

              return (
                <div key={item.title} className="min-w-0">
                  <div className="flex flex-col items-center gap-2 text-center sm:flex-row sm:items-center sm:gap-3 sm:text-left">
                    <div
                      className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full border-2 sm:h-11 sm:w-11 ${
                        active
                          ? "border-[#00A0E3] bg-[#00A0E3] text-white"
                          : completed
                            ? "border-[#00A0E3] bg-[#00A0E3] text-white"
                            : "border-blue-200 text-white"
                      }`}
                    >
                      {completed ? <CheckCircle size={18} /> : <Icon size={18} />}
                    </div>
                    <div className="min-w-0">
                      <p className={`text-[10px] font-bold leading-tight sm:text-sm ${active ? "text-white" : "text-blue-100"}`}>
                        {item.title}
                      </p>
                      <p className="mt-1 hidden text-xs text-blue-200 sm:block">
                        {item.subtitle}
                      </p>
                    </div>
                  </div>
                 
                </div>
              );
            })}
          </div>
        </div>
        {/* Header with segmented progress */}
        <header className="mb-2 rounded-xl border border-blue-100 bg-white p-5 shadow-sm sm:p-7">
          <div className="mb-2 flex items-start justify-between gap-3">
            <div className="min-w-0">
              <h1 className="text-2xl font-extrabold tracking-tight text-[#204B86] sm:text-3xl">
                {steps[step].title}
              </h1>
              <p className="mt-2 text-sm leading-6 text-slate-500">
                {step === 0
                  ? "Fill in the student's basic information."
                  : step === 1
                    ? "Provide previous school details if applicable."
                    : step === 2
                      ? "Choose the class and facilities required."
                      : "Review your application before submitting."}
              </p>
            </div>
            <GraduationCap className="h-8 w-8 shrink-0 text-[#00A0E3] sm:h-9 sm:w-9" />
          </div>

          <div className="grid grid-cols-4 gap-2 sm:gap-4">
            {steps.map((item, index) => {
              const activeOrCompleted = index <= step;
              return (
                <div key={item.title} className="min-w-0">
                  <div
                    className={`h-1.5 rounded-full transition-colors duration-300 sm:h-2 ${
                      activeOrCompleted ? "bg-[#00A0E3]" : "bg-slate-200"
                    }`}
                  />
                  <p
                    className={`mt-2 break-words text-[10px] font-semibold leading-tight sm:text-xs ${
                      index === step
                        ? "text-[#204B86]"
                        : activeOrCompleted
                          ? "text-slate-600"
                          : "text-slate-400"
                    }`}
                  >
                    {item.title === "Student Details"
                      ? "Student"
                      : item.title === "Previous School Details"
                        ? "School"
                        : item.title === "Admission Details"
                          ? "Admission"
                          : "Review"}
                  </p>
                </div>
              );
            })}
          </div>
          <p className="mt-0 text-right text-xs font-medium text-[#204B86]">
            Step {step + 1} of {steps.length}
          </p>
        </header>

        <form onSubmit={handleSubmit}>
          <div className="min-h-[420px] rounded-xl border border-blue-100 bg-white p-4 shadow-sm sm:p-6 lg:p-7">
            {/* Section title */}
            <div className="mb-6 flex items-center gap-3 rounded-lg bg-[#E6F7FD] p-3">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#00A0E3] text-white">
                {(() => {
                  const Icon = steps[step].icon;
                  return <Icon size={21} />;
                })()}
              </div>
              <div>
                <h2 className="text-xm font-bold text-[#173765]">
                  {steps[step].title}
                </h2>
                <p className="mt-1 text-xs text-slate-500">
                  {steps[step].subtitle}
                </p>
              </div>
            </div>

            {/* Step 1: Student Details */}
            {step === 0 && (
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <Field label="Student Name" required>
                  <input
                    required
                    className={inputClass}
                    placeholder="Enter student name"
                    value={form.studentName}
                    onChange={(e) =>
                      updateField("studentName", e.target.value)
                    }
                  />
                </Field>

                <Field label="Date of Birth" required>
                  <input
                    required
                    type="date"
                    className={inputClass}
                    value={form.dob}
                    onChange={(e) => updateField("dob", e.target.value)}
                  />
                </Field>

                <Field label="Father's Name" required>
                  <input
                    required
                    className={inputClass}
                    placeholder="Enter father's name"
                    value={form.fatherName}
                    onChange={(e) =>
                      updateField("fatherName", e.target.value)
                    }
                  />
                </Field>

                <Field label="Mother's Name" required>
                  <input
                    required
                    className={inputClass}
                    placeholder="Enter mother's name"
                    value={form.motherName}
                    onChange={(e) =>
                      updateField("motherName", e.target.value)
                    }
                  />
                </Field>

                <Field label="Guardian's Name">
                  <input
                    className={inputClass}
                    placeholder="Enter guardian's name"
                    value={form.guardianName}
                    onChange={(e) =>
                      updateField("guardianName", e.target.value)
                    }
                  />
                </Field>

                <Field label="Gender" required>
                  <select
                    required
                    className={inputClass}
                    value={form.gender}
                    onChange={(e) => updateField("gender", e.target.value)}
                  >
                    <option value="">Select gender</option>
                    <option value="boy">Male</option>
                    <option value="girl">Female</option>
                    <option value="other">Other</option>
                  </select>
                </Field>

                <Field label="Blood Group">
                  <select
                    className={inputClass}
                    value={form.bloodGroup}
                    onChange={(e) =>
                      updateField("bloodGroup", e.target.value)
                    }
                  >
                    <option value="">Select blood group</option>
                    {["A+", "A-", "B+", "B-", "AB+", "AB-", "O+", "O-"].map(
                      (group) => (
                        <option key={group}>{group}</option>
                      )
                    )}
                  </select>
                </Field>

                <Field label="Mother Tongue" required>
                  <select
                    required
                    className={inputClass}
                    value={form.motherTongue}
                    onChange={(e) =>
                      updateField("motherTongue", e.target.value)
                    }
                  >
                    <option value="">Select mother tongue</option>
                    {[
                      "Kannada",
                      "English",
                      "Hindi",
                      "Tulu",
                      "Tamil",
                      "Telugu",
                      "Urdu",
                      "Beary",
                      "Marathi",
                      "Malayalam",
                      "Konkani",
                      "Others",
                    ].map((language) => (
                      <option key={language}>{language}</option>
                    ))}
                  </select>
                </Field>

                <Field label="Contact Number" required>
                  <input
                    required
                    type="tel"
                    inputMode="numeric"
                    maxLength={10}
                    pattern="[0-9]{10}"
                    className={inputClass}
                    placeholder="Enter contact number"
                    value={form.contactNumber}
                    onChange={(e) =>
                      updateField(
                        "contactNumber",
                        e.target.value.replace(/\D/g, "").slice(0, 10)
                      )
                    }
                  />
                </Field>

                <Field label="Phone Number (Optional)">
                  <input
                    type="tel"
                    inputMode="numeric"
                    maxLength={10}
                    pattern="[0-9]{10}"
                    className={inputClass}
                    placeholder="Enter phone number"
                    value={form.phoneNumber}
                    onChange={(e) =>
                      updateField(
                        "phoneNumber",
                        e.target.value.replace(/\D/g, "").slice(0, 10)
                      )
                    }
                  />
                </Field>
              </div>
            )}

            {/* Step 2: Previous School */}
            {step === 1 && (
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <Field label="Previous School Affiliation">
                  <select
                    className={inputClass}
                    value={form.previousSchoolAffiliation}
                    onChange={(e) =>
                      updateField(
                        "previousSchoolAffiliation",
                        e.target.value
                      )
                    }
                  >
                    <option value="">Select affiliation</option>
                    <option value="CBSE">CBSE</option>
                    <option value="ICSE">ICSE</option>
                    <option value="State">State</option>
                    <option value="Other">Other</option>
                  </select>
                </Field>

                <Field label="SATS Number">
                  <input
                    className={inputClass}
                    placeholder="Enter SATS number"
                    value={form.satsNumber}
                    onChange={(e) =>
                      updateField("satsNumber", e.target.value)
                    }
                  />
                </Field>

                <div className="sm:col-span-2">
                  <Field label="Previous School Name and Address">
                    <textarea
                      rows={4}
                      className={inputClass}
                      placeholder="Enter previous school name and address"
                      value={form.previousSchoolName}
                      onChange={(e) =>
                        updateField("previousSchoolName", e.target.value)
                      }
                    />
                  </Field>
                </div>

                <p className="text-xs leading-5 text-slate-500 sm:col-span-2">
                  Previous school details are not applicable for Nursery
                  students.
                </p>
              </div>
            )}

           
{/* Step 3: Admission Details */}
{step === 2 && (
  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
    <Field label="Admission to Class" required>
  <select
    required
    className={inputClass}
    value={form.admissionClass}
    onChange={(e) =>
      updateField("admissionClass", e.target.value)
    }
    disabled={classesLoading}
  >
    <option value="">
      {classesLoading ? "Loading classes..." : "Select class"}
    </option>

    {classes.map((item) => (
      <option key={item.id} value={item.class_name}>
        {item.class_name}
      </option>
    ))}
  </select>

  {!classesLoading && classes.length === 0 && (
    <p className="mt-1 text-xs text-red-500">
      No classes available. Please contact the school.
    </p>
  )}
</Field>

    {(
      [
        ["hostelFacility", "Hostel Facility"],
        ["schoolBusFacility", "School Bus Facility"],
        ["ksrtcBusPass", "KSRTC Bus Pass"],
      ] as const
    ).map(([key, label]) => (
      <Field key={key} label={label}>
        <select
          className={inputClass}
          value={form[key]}
          onChange={(e) => updateField(key, e.target.value)}
        >
          <option value="Required">Required</option>
          <option value="Not Required">Not Required</option>
        </select>
      </Field>
    ))}
  </div>
)}
            {/* Step 5: Review & Submit */}
            {step === 3 && (
              <div className="space-y-5">
                <div className="rounded-lg border border-blue-100 bg-[#F0F7FF] p-4">
                  <h3 className="font-bold text-[#204B86]">
                    Review Your Application
                  </h3>
                  <p className="mt-1 text-sm text-slate-600">
                    Confirm the information before submitting.
                  </p>
                </div>

                {[
                  {
                    title: "Student Details",
                    rows: [
                      ["Student Name", form.studentName],
                      ["Date of Birth", form.dob],
                      ["Father's Name", form.fatherName],
                      ["Mother's Name", form.motherName],
                      ["Guardian's Name", form.guardianName],
                      ["Gender", form.gender],
                      ["Blood Group", form.bloodGroup],
                      ["Mother Tongue", form.motherTongue],
                      ["Contact Number", form.contactNumber],
                      ["Phone Number", form.phoneNumber],
                    ],
                  },
                  {
                    title: "Previous School Details",
                    rows: [
                      ["Affiliation", form.previousSchoolAffiliation],
                      ["School Name / Address", form.previousSchoolName],
                      ["SATS Number", form.satsNumber],
                    ],
                  },
                  {
                    title: "Admission & Facilities",
                    rows: [
                      ["Admission Class", form.admissionClass],
                      ["Hostel", form.hostelFacility],
                      ["School Bus", form.schoolBusFacility],
                      ["KSRTC Bus Pass", form.ksrtcBusPass],
                    ],
                  },
                ].map((section) => (
                  <section
                    key={section.title}
                    className="overflow-hidden rounded-lg border border-slate-200"
                  >
                    <h3 className="bg-[#204B86] px-4 py-3 text-sm font-bold text-white">
                      {section.title}
                    </h3>
                    <div className="divide-y divide-slate-100">
                      {section.rows.map(([label, value]) => (
                        <div
                          key={label}
                          className="grid grid-cols-1 gap-1 px-4 py-3 sm:grid-cols-[180px_1fr] sm:gap-4"
                        >
                          <p className="text-xs text-slate-500">{label}</p>
                          <p className="break-words text-sm font-medium text-slate-800">
                            {value || "Not provided"}
                          </p>
                        </div>
                      ))}
                    </div>
                  </section>
                ))}

                <p className="text-xs leading-5 text-slate-500">
                  Please ensure that all details are correct before submitting
                  your application.
                </p>
              </div>
            )}

            {error && (
              <p
                role="alert"
                className="mt-5 rounded-lg border border-red-200 bg-red-50 p-3 text-sm text-red-600"
              >
                {error}
              </p>
            )}

            {/* Navigation */}
            <div className="mt-8 flex items-center justify-between gap-3 border-t border-slate-100 pt-5">
              <button
                type="button"
                onClick={previous}
                disabled={step === 0 || loading}
                className="inline-flex items-center gap-2 rounded-md border border-slate-200 px-4 py-2.5 text-sm font-semibold text-[#204B86] transition hover:bg-blue-50 disabled:invisible"
              >
                <ChevronLeft size={17} />
                {step === 0 ? "Cancel" : "Back"}
              </button>

              {step < steps.length - 1 ? (
                <button
                  type="button"
                  onClick={next}
                  className="inline-flex items-center gap-2 rounded-md bg-[#00A0E3] px-6 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-[#0087C2]"
                >
                  Next
                  <ChevronRight size={17} />
                </button>
              ) : (
                <button
                  type="submit"
                  disabled={loading}
                  className="inline-flex items-center gap-2 rounded-md bg-[#00A0E3] px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-[#0087C2] disabled:opacity-60"
                >
                  <Send size={16} />
                  {loading ? "Submitting..." : "Submit Application"}
                </button>
              )}
            </div>
          </div>
        </form>
      </main>
    </div>
  );
}
