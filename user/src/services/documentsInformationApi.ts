
import axios from "axios";
import { API_BASE_URL } from "@/config/constants";

const API = `${API_BASE_URL}/api/documents-information`;

const api = axios.create({
  baseURL: API,
});

// Attach the admin token to protected requests
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem("adminToken");

    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }

    return config;
  },
  (error) => Promise.reject(error)
);

// GET ALL DOCUMENTS
export const getDocumentsInformation = () => {
  return api.get("/");
};

// SAVE DOCUMENT
export const saveDocumentsInformation = (data: FormData) => {
  return api.post("/", data);
};

// UPDATE DOCUMENT
export const updateDocumentsInformation = (
  id: number,
  data: FormData
) => {
  return api.put(`/${id}`, data);
};

// DELETE DOCUMENT
export const deleteDocumentsInformation = (id: number) => {
  return api.delete(`/${id}`);
};
