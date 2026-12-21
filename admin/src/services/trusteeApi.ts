
import axios from "axios";
import { API_BASE_URL } from "@/config/constants";

const TRUSTEE_URL = `${API_BASE_URL}/api/trustees`;

const getAuthHeaders = () => {
  const token = sessionStorage.getItem("adminToken");

  return token
    ? { Authorization: `Bearer ${token}` }
    : {};
};

export const getTrustees = async () => {
  const response = await axios.get(TRUSTEE_URL);
  return response.data;
};

export const saveTrustee = async (data: FormData) => {
  const response = await axios.post(TRUSTEE_URL, data, {
    headers: getAuthHeaders(),
  });

  return response.data;
};

export const updateTrustee = async (id: number, data: FormData) => {
  const response = await axios.put(`${TRUSTEE_URL}/${id}`, data, {
    headers: getAuthHeaders(),
  });

  return response.data;
};

export const deleteTrustee = async (id: number) => {
  const response = await axios.delete(`${TRUSTEE_URL}/${id}`, {
    headers: getAuthHeaders(),
  });

  return response.data;
};
 