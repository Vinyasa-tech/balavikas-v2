import axios from "axios";
import { API_BASE_URL } from "@/config/constants";

const API = API_BASE_URL + "/api/news";

// GET ALL NEWS
export const getNews = () => axios.get(API);

// GET SINGLE NEWS WITH VIDEO AND PARAGRAPHS
export const getNewsById = (id: number | string) =>
  axios.get(`${API}/${id}`);