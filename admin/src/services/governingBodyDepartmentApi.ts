
import { API_BASE_URL } from "@/config/constants";
import apiClient from "./apiClient";

const API = API_BASE_URL + "/api/governing-body-departments";

// ================= GET ALL DEPARTMENTS =================

export const getGoverningBodyDepartment = () =>
  apiClient.get(API);

// ================= GET DEPARTMENT BY ID =================

export const getGoverningBodyDepartmentById = (id: number) =>
  apiClient.get(`${API}/${id}`);

// ================= SAVE DEPARTMENT =================

export const saveGoverningBodyDepartment = (data: {
  departmentName: string;
}) =>
  apiClient.post(API, data);

// ================= UPDATE DEPARTMENT =================

export const updateGoverningBodyDepartment = (
  id: number,
  data: {
    departmentName: string;
  }
) =>
  apiClient.put(`${API}/${id}`, data);

// ================= DELETE DEPARTMENT =================

export const deleteGoverningBodyDepartment = (id: number) =>
  apiClient.delete(`${API}/${id}`);
