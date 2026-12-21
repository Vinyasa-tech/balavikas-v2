export const validateGoverningBodyDepartment = (
  data: any
) => {

  if (!data.departmentName || !data.departmentName.trim()) {

    return "Department Name is required";

  }

  return null;

};