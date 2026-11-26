
const validGenders = ["boy", "girl", "other"];

const validFacilities = ["Required", "Not Required"];

export const validateApplication = (data: any): string | null => {
  if (!data || typeof data !== "object") {
    return "Invalid application data";
  }

  const requiredFields = [
    ["studentName", "Student Name"],
    ["fatherName", "Father's Name"],
    ["motherName", "Mother's Name"],
    ["dob", "Date of Birth"],
    ["gender", "Gender"],
    ["contactNumber", "Contact Number"],
    ["motherTongue", "Mother Tongue"],
    ["admissionClass", "Admission Class"],
  ];

  for (const [key, label] of requiredFields) {
    if (
      typeof data[key] !== "string" ||
      !data[key].trim()
    ) {
      return `${label} is required`;
    }
  }

  if (!validGenders.includes(data.gender)) {
    return "Please select a valid gender";
  }

  if (!/^[0-9]{10}$/.test(data.contactNumber)) {
    return "Contact number must contain exactly 10 digits";
  }

  if (
    data.phoneNumber &&
    !/^[0-9]{10}$/.test(data.phoneNumber)
  ) {
    return "Phone number must contain exactly 10 digits";
  }

  if (!/^\d{4}-\d{2}-\d{2}$/.test(data.dob)) {
    return "Please provide a valid date of birth";
  }

  const dob = new Date(`${data.dob}T00:00:00Z`);

  if (
    Number.isNaN(dob.getTime()) ||
    dob.toISOString().slice(0, 10) !== data.dob ||
    dob.getTime() > Date.now()
  ) {
    return "Please provide a valid date of birth";
  }

  for (const key of [
    "hostelFacility",
    "schoolBusFacility",
    "ksrtcBusPass",
  ]) {
    if (
      data[key] !== undefined &&
      !validFacilities.includes(data[key])
    ) {
      return `Invalid value for ${key}`;
    }
  }

  if (
    data.bloodGroup &&
    !["A+", "A-", "B+", "B-", "AB+", "AB-", "O+", "O-"].includes(
      data.bloodGroup
    )
  ) {
    return "Please select a valid blood group";
  }

  return null;
};
