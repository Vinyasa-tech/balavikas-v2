export const validateAbout = (data: any) => {
  if (!data.schoolName || !data.quote) {
    return "Required fields missing";
  }

  return null;
};