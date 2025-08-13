const FeedbackCard = ({ feedback }) => {
  return (
    <div className="bg-white shadow-md rounded-lg p-4 border border-gray-200 hover:shadow-lg transition">
      <div className="flex items-center mb-2">
        <img
          src={feedback.avatar || "https://via.placeholder.com/50"}
          alt={feedback.name}
          className="w-12 h-12 rounded-full mr-3"
        />
        <div>
          <h3 className="text-lg font-semibold">{feedback.name}</h3>
          <p className="text-gray-500 text-sm">{feedback.email}</p>
        </div>
      </div>
      <p className="text-gray-700">{feedback.message}</p>
      <div className="mt-2 text-sm text-gray-400">
        Submitted on: {new Date(feedback.date).toLocaleDateString()}
      </div>
    </div>
  );
};

export default FeedbackCard;
