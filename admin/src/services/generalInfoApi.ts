import { API_BASE_URL } from "@/config/constants";
import apiClient from "./apiClient";

const API = `${API_BASE_URL}/api/general-info`;

export const getGeneralInfo = () => {
  return apiClient.get(API);
};

export const saveGeneralInfo = (data: any) => {
  return apiClient.post(API, data);
};

export const updateGeneralInfo = (data: any) => {
  return apiClient.put(API, data);
};

export const deleteGeneralInfo = () => {
  return apiClient.delete(API);
};