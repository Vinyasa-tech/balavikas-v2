export const validateClass = (data: any) => {
  if (
    !data.className ||
    typeof data.className !== "string" ||
    !data.className.trim()
  ) {
    return "Class Name is required";
  }

  return null;
};