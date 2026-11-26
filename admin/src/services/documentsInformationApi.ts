
import { API_BASE_URL } from "@/config/constants";
import apiClient from "./apiClient";

const API = API_BASE_URL + "/api/documents-information";

// SAVE DOCUMENT
export const saveDocumentsInformation = (data: FormData) =>
  apiClient.post(API, data);

// GET ALL DOCUMENTS
export const getDocumentsInformation = () =>
  apiClient.get(API);

// UPDATE DOCUMENT
export const updateDocumentsInformation = (
  id: number,
  data: FormData
) =>
  apiClient.put(`${API}/${id}`, data);

// DELETE DOCUMENT
export const deleteDocumentsInformation = (id: number) =>
  apiClient.delete(`${API}/${id}`);
