
import { API_BASE_URL } from "@/config/constants";
import apiClient from "./apiClient";

const API = API_BASE_URL + "/api/result-academics";

// SAVE RESULT & ACADEMICS
export const saveResultAcademics = (data: FormData) =>
  apiClient.post(API, data);

// GET ALL RESULT & ACADEMICS
export const getResultAcademics = () =>
  apiClient.get(API);

// UPDATE RESULT & ACADEMICS
export const updateResultAcademics = (
  id: number,
  data: FormData
) =>
  apiClient.put(`${API}/${id}`, data);

// DELETE RESULT & ACADEMICS
export const deleteResultAcademics = (id: number) =>
  apiClient.delete(`${API}/${id}`);
