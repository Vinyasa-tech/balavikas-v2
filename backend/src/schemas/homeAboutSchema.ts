
export const validateHomeAbout = (body: any) => {
  if (
    !body.school_heading ||
    !body.school_heading.trim()
  ) {
    return "School Heading is Required";
  }

  if (
    !body.content ||
    !body.content.trim()
  ) {
    return "Home About Content is Required";
  }

  return null;
};
