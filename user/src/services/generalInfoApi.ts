import axios from "axios";
import { API_BASE_URL } from "@/config/constants";

const API = `${API_BASE_URL}/api/general-info`;

export const getGeneralInfo = () => {
  return axios.get(API);
};

export const saveGeneralInfo = (data: any) => {
  return axios.post(API, data);
};

export const updateGeneralInfo = (data: any) => {
  return axios.put(API, data);
};

export const deleteGeneralInfo = () => {
  return axios.delete(API);
};