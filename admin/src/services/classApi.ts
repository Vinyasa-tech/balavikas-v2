
import { API_BASE_URL } from "@/config/constants";
import apiClient from "./apiClient";

const API = API_BASE_URL + "/api/classes";

// Get all classes
export const getClasses = () =>
  apiClient.get(API);

// Get class by ID
export const getClassById = (id: string) =>
  apiClient.get(`${API}/${id}`);

// Add class
export const addClass = (data: { className: string }) =>
  apiClient.post(`${API}/add`, data);

// Update class
export const updateClass = (
  id: string,
  data: { className: string }
) =>
  apiClient.put(`${API}/${id}`, data);

// Delete class
export const deleteClass = (id: string) =>
  apiClient.delete(`${API}/${id}`);
