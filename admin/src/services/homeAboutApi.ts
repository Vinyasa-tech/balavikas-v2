
import axios from "axios";
import { API_BASE_URL } from "@/config/constants";

const API = `${API_BASE_URL}/api/home-about`;

const getAuthConfig = () => ({
  headers: {
    Authorization: `Bearer ${sessionStorage.getItem("adminToken")}`,
  },
});

export const getHomeAbout = () => axios.get(API);

export const saveHomeAbout = (data: FormData) =>
  axios.post(API, data, getAuthConfig());

export const updateHomeAbout = (id: number, data: FormData) =>
  axios.put(`${API}/${id}`, data, getAuthConfig());
