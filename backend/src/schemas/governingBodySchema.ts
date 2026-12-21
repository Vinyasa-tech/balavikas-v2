
export const validateGoverningBody = (
  data: any
) => {

  if (!data.name || !data.name.trim()) {
    return "Name is required";
  }

  if (!data.role || !data.role.trim()) {
    return "Role is required";
  }

  if (!data.content || !data.content.trim()) {
    return "Content is required";
  }

  if (!data.department_id) {
    return "Department is required";
  }

  return null;

};
