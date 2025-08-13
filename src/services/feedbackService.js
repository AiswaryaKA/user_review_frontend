import axios from "axios";

export const submitFeedback = async (feedbackData) => {
  const token = localStorage.getItem("token"); // assuming you stored it after login
  return axios.post("http://localhost:5000/api/feedback", feedbackData, {
    headers: {
      Authorization: `Bearer ${token}`, // send token for auth
    },
  });
};
