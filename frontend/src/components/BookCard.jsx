import React from 'react';
import { Link } from 'react-router-dom';

const BookCard = ({ book }) => {
  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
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

  return (
    <div className="bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow duration-200 p-6 border border-gray-200 hover:-translate-y-1 transform transition-transform">
      <div className="mb-4">
        <h3 className="text-xl font-bold text-slate-800 mb-2 leading-tight">{book.title}</h3>
        <div className="flex items-center gap-2">
          <div className="flex gap-1 text-lg">
            {renderStars(book.averageRating || 0)}
          </div>
          <span className="text-sm text-gray-600 font-medium">
            ({book.averageRating ? book.averageRating.toFixed(1) : 'No rating'})
          </span>
        </div>
      </div>
      
      <div className="mb-4 space-y-2">
        <p className="text-gray-700">
          <span className="font-semibold">Author:</span> {book.author}
        </p>
        <p className="text-gray-700">
          <span className="font-semibold">Published:</span> {formatDate(book.publicationDate)}
        </p>
      </div>
      
      {book.description && (
        <div className="mb-4">
          <p className="text-gray-600 leading-relaxed">
            {book.description.length > 150 
              ? `${book.description.substring(0, 150)}...` 
              : book.description}
          </p>
        </div>
      )}
      
      <div className="flex justify-end">
        <Link 
          to={`/book/${book._id}`} 
          className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-md font-medium transition-colors duration-200"
        >
          View Details
        </Link>
      </div>
    </div>
  );
};

export default BookCard;
