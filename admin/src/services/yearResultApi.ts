
import { API_BASE_URL } from "@/config/constants";
import apiClient from "./apiClient";

// SAVE YEAR RESULT
export const saveYearResult = (data: any) => {
  return apiClient.post(
    API_BASE_URL + "/api/year-results",
    data
  );
};

// GET ALL YEAR RESULTS
export const getYearResults = () => {
  return apiClient.get(
    API_BASE_URL + "/api/year-results"
  );
};

// GET YEAR RESULT BY ID
export const getYearResultById = (id: number) => {
  return apiClient.get(
    API_BASE_URL + `/api/year-results/${id}`
  );
};

// UPDATE YEAR RESULT
export const updateYearResult = (
  id: number,
  data: any
) => {
  return apiClient.put(
    API_BASE_URL + `/api/year-results/${id}`,
    data
  );
};

// DELETE YEAR RESULT
export const deleteYearResult = (id: number) => {
  return apiClient.delete(
    API_BASE_URL + `/api/year-results/${id}`
  );
};
