/*import React, { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { useApi } from '../hooks/useApi';
import { booksAPI, reviewsAPI } from '../services/api';
import { useAuth } from '../contexts/AuthContext';
import Layout from '../components/Layout';
import BookCard from '../components/BookCard';
import ReviewForm from '../components/ReviewForm';
import LoadingSpinner from '../components/LoadingSpinner';

const BookDetailsPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user, isAuthenticated } = useAuth();
  const { execute, loading, error } = useApi();
  
  const [book, setBook] = useState(null);
  const [reviews, setReviews] = useState([]);
  const [userReview, setUserReview] = useState(null);
  const [showReviewForm, setShowReviewForm] = useState(false);
  const [isEditingReview, setIsEditingReview] = useState(false);

  useEffect(() => {
    fetchBookDetails();
    fetchReviews();
  }, [id]);

  const fetchBookDetails = async () => {
    try {
      const response = await execute(() => booksAPI.getBookById(id));
      setBook(response);
    } catch (err) {
      console.error('Error fetching book details:', err);
    }
  };

  const fetchReviews = async () => {
    try {
      const response = await execute(() => reviewsAPI.getBookReviews(id));
      setReviews(response.reviews || []);
      
      // Check if current user has a review
      if (isAuthenticated() && user) {
        const userReview = response.reviews?.find(review => review.user._id === user._id);
        setUserReview(userReview || null);
      }
    } catch (err) {
      console.error('Error fetching reviews:', err);
    }
  };

  const handleReviewSubmit = async (reviewData) => {
    try {
      if (isEditingReview && userReview) {
        // Update existing review
        await execute(() => reviewsAPI.updateReview(userReview._id, reviewData));
      } else {
        // Create new review
        await execute(() => reviewsAPI.createReview(id, reviewData));
      }
      
      // Refresh reviews
      await fetchReviews();
      setShowReviewForm(false);
      setIsEditingReview(false);
    } catch (err) {
      console.error('Error submitting review:', err);
    }
  };

  const handleEditReview = () => {
    setIsEditingReview(true);
    setShowReviewForm(true);
  };

  const handleDeleteReview = async () => {
    if (window.confirm('Are you sure you want to delete your review?')) {
      try {
        await execute(() => reviewsAPI.deleteReview(userReview._id));
        await fetchReviews();
        setUserReview(null);
      } catch (err) {
        console.error('Error deleting review:', err);
      }
    }
  };

  const renderStars = (rating) => {
    const stars = [];
    const fullStars = Math.floor(rating);
    const hasHalfStar = rating % 1 !== 0;
    
    for (let i = 0; i < fullStars; i++) {
      stars.push(<span key={i} className="text-yellow-400">★</span>);
    }
    
    if (hasHalfStar) {
      stars.push(<span key="half" className="text-yellow-400 opacity-70">★</span>);
    }
    
    const emptyStars = 5 - Math.ceil(rating);
    for (let i = 0; i < emptyStars; i++) {
      stars.push(<span key={`empty-${i}`} className="text-gray-300">☆</span>);
    }
    
    return stars;
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  if (loading && !book) {
    return (
      <Layout>
        <div className="flex justify-center items-center min-h-[400px]">
          <LoadingSpinner text="Loading book details..." />
        </div>
      </Layout>
    );
  }

  if (error && !book) {
    return (
      <Layout>
        <div className="text-center py-12">
          <h2 className="text-2xl font-bold text-red-600 mb-4">Book Not Found</h2>
          <p className="text-gray-600 mb-6">The book you're looking for doesn't exist or has been removed.</p>
          <Link to="/" className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-md font-medium transition-colors">
            Back to Home
          </Link>
        </div>
      </Layout>
    );
  }

  if (!book) return null;

  return (
    <Layout>
      <div className="max-w-4xl mx-auto">
        <div className="mb-6 text-sm text-gray-500">
          <Link to="/" className="text-blue-600 hover:text-blue-700">Home</Link>
          <span className="mx-2">/</span>
          <span>Book Details</span>
        </div>

        <div className="bg-white rounded-lg shadow-md p-8 mb-8">
          <div>
            <h1 className="text-3xl font-bold text-slate-800 mb-2">{book.title}</h1>
            <p className="text-gray-600 text-lg mb-6 italic">by {book.author}</p>
            
            <div className="space-y-4 mb-8">
              <div className="flex items-center gap-3">
                <span className="font-medium text-gray-700">Average Rating:</span>
                <div className="flex gap-1 text-xl">
                  {renderStars(book.averageRating || 0)}
                </div>
                <span className="text-gray-600 font-medium">
                  ({book.averageRating ? book.averageRating.toFixed(1) : 'No rating'})
                </span>
              </div>
              
              <div className="flex items-center gap-3">
                <span className="font-medium text-gray-700">Published:</span>
                <span className="text-gray-600">{formatDate(book.publicationDate)}</span>
              </div>
            </div>

            {book.description && (
              <div>
                <h3 className="text-xl font-semibold text-slate-800 mb-4">Description</h3>
                <p className="text-gray-700 leading-relaxed">{book.description}</p>
              </div>
            )}
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-md p-8">
          <div className="flex justify-between items-center mb-6 flex-wrap gap-4">
            <h2 className="text-2xl font-bold text-slate-800">Reviews ({reviews.length})</h2>
            
            {isAuthenticated() && (
              <div className="flex gap-3">
                {userReview ? (
                  <>
                    <button 
                      onClick={handleEditReview} 
                      className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-md text-sm font-medium transition-colors"
                    >
                      Edit Review
                    </button>
                    <button 
                      onClick={handleDeleteReview} 
                      className="bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-md text-sm font-medium transition-colors"
                    >
                      Delete Review
                    </button>
                  </>
                ) : (
                  <button 
                    onClick={() => setShowReviewForm(true)}
                    className="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-md text-sm font-medium transition-colors"
                  >
                    Add Review
                  </button>
                )}
              </div>
            )}
          </div>

          {showReviewForm && (
            <ReviewForm
              onSubmit={handleReviewSubmit}
              initialValues={isEditingReview ? userReview : {}}
              isEditing={isEditingReview}
            />
          )}

          {reviews.length === 0 ? (
            <div className="text-center py-8">
              <p className="text-gray-500">No reviews yet. Be the first to review this book!</p>
            </div>
          ) : (
            <div className="space-y-6">
              {reviews.map((review) => (
                <div key={review._id} className="border border-gray-200 rounded-lg p-6 bg-gray-50">
                  <div className="flex justify-between items-start mb-4 flex-wrap gap-2">
                    <div className="flex items-center gap-4">
                      <span className="font-medium text-slate-800">{review.user.name}</span>
                      <div className="flex gap-1 text-lg">
                        {renderStars(review.rating)}
                      </div>
                    </div>
                    <span className="text-gray-500 text-sm">
                      {formatDate(review.createdAt)}
                    </span>
                  </div>
                  <div>
                    <p className="text-gray-700 leading-relaxed">{review.comment}</p>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </Layout>
  );
};

export default BookDetailsPage;
*/