
import axios from "axios";
import { API_BASE_URL } from "@/config/constants";

const API = `${API_BASE_URL}/api/result-academics`;

export const getResultAcademics = () => {
  return axios.get(API);
};

export const saveResultAcademics = (data: FormData) => {
  return axios.post(API, data);
};

export const updateResultAcademics = (
  id: number,
  data: FormData
) => {
  return axios.put(`${API}/${id}`, data);
};

export const deleteResultAcademics = (id: number) => {
  return axios.delete(`${API}/${id}`);
};
