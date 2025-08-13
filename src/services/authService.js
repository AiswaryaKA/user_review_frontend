import API from "./axiosConfig";

export const registerUser = (data) => API.post("/auth/signup", data);
export const loginUser = (data) => API.post("/auth/signin", data);
