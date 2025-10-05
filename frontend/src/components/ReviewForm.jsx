import React, { useState } from 'react';
import { useForm } from '../hooks/useForm';

const ReviewForm = ({ onSubmit, initialValues = {}, isEditing = false }) => {
  const validationRules = {
    rating: {
      required: 'Rating is required',
      validate: (value) => {
        const num = parseInt(value);
        if (isNaN(num) || num < 1 || num > 5) {
          return 'Rating must be between 1 and 5';
        }
        return '';
      }
    },
    comment: {
      required: 'Comment is required',
      minLength: 'Comment must be at least 10 characters',
      maxLength: 'Comment must not exceed 500 characters'
    }
  };

  const { values, errors, handleChange, handleBlur, validateForm } = useForm(
    {
      rating: initialValues.rating || '',
      comment: initialValues.comment || ''
    },
    validationRules
  );

  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!validateForm()) {
      return;
    }

    setIsSubmitting(true);
    try {
      await onSubmit({
        rating: parseInt(values.rating),
        comment: values.comment.trim()
      });
    } catch (error) {
      console.error('Error submitting review:', error);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <form className="bg-white rounded-lg shadow-md p-6 mb-8" onSubmit={handleSubmit}>
      <h3 className="text-xl font-bold text-slate-800 mb-6">
        {isEditing ? 'Edit Review' : 'Add Review'}
      </h3>
      
      <div className="mb-6">
        <label htmlFor="rating" className="block text-sm font-medium text-gray-700 mb-2">
          Rating *
        </label>
        <select
          id="rating"
          name="rating"
          value={values.rating}
          onChange={handleChange}
          onBlur={handleBlur}
          className={`w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 ${
            errors.rating ? 'border-red-500' : 'border-gray-300'
          }`}
        >
          <option value="">Select a rating</option>
          <option value="1">1 - Poor</option>
          <option value="2">2 - Fair</option>
          <option value="3">3 - Good</option>
          <option value="4">4 - Very Good</option>
          <option value="5">5 - Excellent</option>
        </select>
        {errors.rating && <span className="text-red-500 text-sm mt-1 block">{errors.rating}</span>}
      </div>

      <div className="mb-6">
        <label htmlFor="comment" className="block text-sm font-medium text-gray-700 mb-2">
          Comment *
        </label>
        <textarea
          id="comment"
          name="comment"
          value={values.comment}
          onChange={handleChange}
          onBlur={handleBlur}
          placeholder="Share your thoughts about this book..."
          rows="4"
          className={`w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 resize-vertical ${
            errors.comment ? 'border-red-500' : 'border-gray-300'
          }`}
        />
        <div className="text-right text-sm text-gray-500 mt-1">
          {values.comment.length}/500 characters
        </div>
        {errors.comment && <span className="text-red-500 text-sm mt-1 block">{errors.comment}</span>}
      </div>

      <div className="flex justify-end">
        <button
          type="submit"
          className="bg-green-600 hover:bg-green-700 disabled:bg-gray-400 text-white px-6 py-2 rounded-md font-medium transition-colors duration-200 disabled:cursor-not-allowed"
          disabled={isSubmitting}
        >
          {isSubmitting ? 'Submitting...' : (isEditing ? 'Update Review' : 'Submit Review')}
        </button>
      </div>
    </form>
  );
};

export default ReviewForm;
