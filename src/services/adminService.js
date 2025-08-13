import API from "./axiosConfig";

export const getAllFeedback = () => API.get("/admin/feedback");
