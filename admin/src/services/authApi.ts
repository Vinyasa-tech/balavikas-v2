import apiClient from "./apiClient";

export const login = (data: {
  username: string;
  password: string;
}) => {
  return apiClient.post("/api/auth/login", data);
};