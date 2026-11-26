
import axios from "axios";

import { API_BASE_URL } from "@/config/constants";

const API = API_BASE_URL + "/api/home-about";

export const getHomeAbout = () =>
  axios.get(API);

export const saveHomeAbout = (
  data: FormData
) =>
  axios.post(
    API,
    data,
    {
      headers: {
        "Content-Type": "multipart/form-data",
      },
    }
  );

export const updateHomeAbout = (
  id: string,
  data: FormData
) =>
  axios.put(
    `${API}/${id}`,
    data,
    {
      headers: {
        "Content-Type": "multipart/form-data",
      },
    }
  );

export const deleteHomeAbout = (
  id: string
) =>
  axios.delete(
    `${API}/${id}`
  );
