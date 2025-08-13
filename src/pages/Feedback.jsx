import React, { useState } from "react";
import axios from "axios";

const FeedbackForm = () => {
  const [rating, setRating] = useState(5);
  const [comments, setComments] = useState("");
  const [message, setMessage] = useState("");
  const token = localStorage.getItem("token"); // Make sure user is logged in

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!token) {
      setMessage("You must be logged in to submit feedback.");
      return;
    }

    try {
      const res = await axios.post(
        "http://localhost:5000/api/feedback", // Adjust endpoint if needed
        { rating, comments },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );
      setMessage(res.data.message || "Feedback submitted successfully!");
      setComments("");
      setRating(5);
    } catch (error) {
      console.error(error);
      setMessage(error.response?.data?.message || "Error submitting feedback");
    }
  };

  return (
    <div className="max-w-md mx-auto p-4 border rounded shadow-md mt-10">
      <h2 className="text-lg font-bold mb-4">Submit Feedback</h2>
      <form onSubmit={handleSubmit}>
        <label className="block mb-2 font-semibold">Rating (1-5)</label>
        <input
          type="number"
          min="1"
          max="5"
          value={rating}
          onChange={(e) => setRating(Number(e.target.value))}
          className="border p-2 w-full rounded mb-4"
          required
        />

        <label className="block mb-2 font-semibold">Comments</label>
        <textarea
          value={comments}
          onChange={(e) => setComments(e.target.value)}
          className="border p-2 w-full rounded mb-4"
          rows="4"
          placeholder="Your feedback..."
          required
        />

        <button
          type="submit"
          className="bg-yellow-600 text-white px-4 py-2 rounded hover:bg-yellow-800"
        >
          Submit
        </button>
      </form>

      {message && <p className="mt-4 text-sm text-green-600 font-bold">{message}</p>}
    </div>
  );
};

export default FeedbackForm;
