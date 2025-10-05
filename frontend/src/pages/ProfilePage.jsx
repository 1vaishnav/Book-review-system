import React, { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";

const ProfilePage = () => {
  const navigate = useNavigate();
  const [user, setUser] = useState(null);
  const [activeTab, setActiveTab] = useState("books");
  const [userBooks, setUserBooks] = useState([]);
  const [userReviews, setUserReviews] = useState([]);

  useEffect(() => {
    // Get user info from localStorage
    const storedUser = localStorage.getItem("user");
    if (!storedUser) {
      navigate("/login");
      return;
    }
    setUser(JSON.parse(storedUser));

    // Fetch user books & reviews (mock for now)
    // Replace with API calls later
    setUserBooks([
      { _id: "1", title: "Book 1", author: "Author A" },
      { _id: "2", title: "Book 2", author: "Author B" },
    ]);

    setUserReviews([
      { _id: "r1", book: { _id: "1", title: "Book 1", author: "Author A" }, rating: 4, comment: "Great book!", createdAt: new Date() },
      { _id: "r2", book: { _id: "2", title: "Book 2", author: "Author B" }, rating: 5, comment: "Loved it!", createdAt: new Date() },
    ]);
  }, [navigate]);

  const renderStars = (rating) => {
    return Array.from({ length: 5 }, (_, i) =>
      i < rating ? (
        <span key={i} className="text-yellow-400">★</span>
      ) : (
        <span key={i} className="text-gray-300">☆</span>
      )
    );
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString("en-US", {
      year: "numeric",
      month: "long",
      day: "numeric",
    });
  };

  if (!user) return null;

  return (
    <div className="max-w-7xl mx-auto mt-10 px-4">
      {/* Header */}
      <div className="bg-gradient-to-r from-blue-600 to-purple-600 text-white p-6 rounded-lg mb-8">
        <h1 className="text-3xl font-bold mb-1">Welcome, {user.name}</h1>
        <p className="text-blue-100">{user.email}</p>
        <div className="flex gap-8 mt-4">
          <div>
            <span className="block text-2xl font-bold">{userBooks.length}</span>
            <span className="text-blue-100 text-sm">Books Added</span>
          </div>
          <div>
            <span className="block text-2xl font-bold">{userReviews.length}</span>
            <span className="text-blue-100 text-sm">Reviews Written</span>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="bg-white rounded-lg shadow-md overflow-hidden mb-8">
        <div className="flex border-b border-gray-200">
          <button
            className={`flex-1 px-6 py-4 font-medium transition-colors ${
              activeTab === "books" ? "bg-blue-600 text-white" : "text-gray-600 hover:bg-gray-50"
            }`}
            onClick={() => setActiveTab("books")}
          >
            My Books ({userBooks.length})
          </button>
          <button
            className={`flex-1 px-6 py-4 font-medium transition-colors ${
              activeTab === "reviews" ? "bg-blue-600 text-white" : "text-gray-600 hover:bg-gray-50"
            }`}
            onClick={() => setActiveTab("reviews")}
          >
            My Reviews ({userReviews.length})
          </button>
        </div>

        {/* Tab Content */}
        <div className="p-6">
          {activeTab === "books" && (
            <div>
              {userBooks.length === 0 ? (
                <p>No books added yet.</p>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {userBooks.map((book) => (
                    <div key={book._id} className="p-4 border rounded-lg shadow-sm">
                      <h3 className="font-semibold text-lg">{book.title}</h3>
                      <p className="text-gray-600 text-sm">by {book.author}</p>
                      <div className="flex gap-2 mt-2">
                        <Link
                          to={`/edit-book/${book._id}`}
                          className="bg-blue-600 text-white px-3 py-1 rounded text-sm"
                        >
                          Edit
                        </Link>
                        <button className="bg-red-600 text-white px-3 py-1 rounded text-sm">
                          Delete
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {activeTab === "reviews" && (
            <div>
              {userReviews.length === 0 ? (
                <p>No reviews written yet.</p>
              ) : (
                <div className="space-y-4">
                  {userReviews.map((review) => (
                    <div key={review._id} className="p-4 border rounded-lg bg-gray-50">
                      <h3 className="font-semibold">{review.book.title} by {review.book.author}</h3>
                      <div className="text-yellow-400">{renderStars(review.rating)}</div>
                      <p className="text-gray-700 mt-2">{review.comment}</p>
                      <span className="text-gray-500 text-sm">Reviewed on {formatDate(review.createdAt)}</span>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default ProfilePage;
