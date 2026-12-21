
export const validateTrustee = (data: any) => {
  if (!data.trustees_name?.trim()) {
    return "Trustee name is required";
  }

  if (!data.trustees_designation?.trim()) {
    return "Trustee designation is required";
  }

  if (!data.trustees_message?.trim()) {
    return "Trustee message is required";
  }

  return null;
};
