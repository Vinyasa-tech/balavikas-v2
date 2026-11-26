import axios from "axios";
import { API_BASE_URL } from "@/config/constants";

const API = `${API_BASE_URL}/api/classes`;

// Get classes for admission dropdown
export const getClasses = () => {
  return axios.get(API);
};