
import axios from "axios";
import { API_BASE_URL } from "@/config/constants";

const API = API_BASE_URL + "/api/result-academics";

export const getResultAcademic = () => axios.get(API);
