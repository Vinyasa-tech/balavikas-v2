
export const validateFeedback = (data: any) => {
  if (!data.name || !data.name.trim()) {
    return "Name Required";
  }

  if (!data.email || !data.email.trim()) {
    return "Email Required";
  }

  if (!data.rating || data.rating < 1 || data.rating > 5) {
    return "Valid Rating Required";
  }

  if (!data.message || !data.message.trim()) {
    return "Feedback Required";
  }

  return null;
};
