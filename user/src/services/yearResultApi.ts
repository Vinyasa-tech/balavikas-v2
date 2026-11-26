
import axios from "axios";
import { API_BASE_URL } from "@/config/constants";

const API = `${API_BASE_URL}/api/year-results`;

// GET ALL YEAR RESULTS
export const getYearResults = () => {
  return axios.get(API);
};
