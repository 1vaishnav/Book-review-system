/*import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import Layout from '../components/Layout';
import LoadingSpinner from '../components/LoadingSpinner';

const AddEditBookPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { isAuthenticated } = useAuth();
  const { execute, loading, error, clearError } = useApi();
  
  const isEditing = !!id;
  const [book, setBook] = useState(null);

  const validationRules = {
    title: {
      required: 'Title is required',
      minLength: 'Title must be at least 2 characters',
      maxLength: 'Title must not exceed 200 characters'
    },
    author: {
      required: 'Author is required',
      minLength: 'Author name must be at least 2 characters',
      maxLength: 'Author name must not exceed 100 characters'
    },
    description: {
      required: 'Description is required',
      minLength: 'Description must be at least 10 characters',
      maxLength: 'Description must not exceed 2000 characters'
    },
    publicationDate: {
      required: 'Publication date is required',
      validate: (value) => {
        const date = new Date(value);
        const now = new Date();
        if (date > now) {
          return 'Publication date cannot be in the future';
        }
        if (date.getFullYear() < 1000) {
          return 'Please enter a valid publication date';
        }
        return '';
      }
    }
  };

  const { values, errors, handleChange, handleBlur, validateForm, setFieldValue } = useForm(
    {
      title: '',
      author: '',
      description: '',
      publicationDate: ''
    },
    validationRules
  );

  useEffect(() => {
    // Redirect if not authenticated
    if (!isAuthenticated()) {
      navigate('/login');
      return;
    }

    // Fetch book data if editing
    if (isEditing) {
      fetchBook();
    }
  }, [id, isAuthenticated, navigate]);

  const fetchBook = async () => {
    try {
      const response = await execute(() => booksAPI.getBookById(id));
      setBook(response);
      
      // Populate form with existing data
      setFieldValue('title', response.title);
      setFieldValue('author', response.author);
      setFieldValue('description', response.description);
      setFieldValue('publicationDate', response.publicationDate.split('T')[0]); // Format for date input
    } catch (err) {
      console.error('Error fetching book:', err);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    clearError();

    if (!validateForm()) {
      return;
    }

    try {
      const bookData = {
        title: values.title.trim(),
        author: values.author.trim(),
        description: values.description.trim(),
        publicationDate: values.publicationDate
      };

      if (isEditing) {
        await execute(() => booksAPI.updateBook(id, bookData));
      } else {
        await execute(() => booksAPI.createBook(bookData));
      }

      navigate('/');
    } catch (err) {
      console.error('Error saving book:', err);
    }
  };

  const handleCancel = () => {
    navigate('/');
  };

  if (loading && isEditing && !book) {
    return (
      <Layout>
        <div className="flex justify-center items-center min-h-[400px]">
          <LoadingSpinner text="Loading book details..." />
        </div>
      </Layout>
    );
  }

  return (
    <Layout>
      <div className="max-w-2xl mx-auto">
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-slate-800 mb-2">
            {isEditing ? 'Edit Book' : 'Add New Book'}
          </h1>
          <p className="text-gray-600">
            {isEditing ? 'Update the book information' : 'Share a new book with the community'}
          </p>
        </div>

        <div className="bg-white rounded-lg shadow-xl p-8">
          <form onSubmit={handleSubmit} className="space-y-6">
            {error && (
              <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-md">
                {error}
              </div>
            )}

            <div>
              <label htmlFor="title" className="block text-sm font-medium text-gray-700 mb-2">
                Book Title *
              </label>
              <input
                type="text"
                id="title"
                name="title"
                value={values.title}
                onChange={handleChange}
                onBlur={handleBlur}
                placeholder="Enter the book title"
                className={`w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 ${
                  errors.title ? 'border-red-500' : 'border-gray-300'
                }`}
              />
              {errors.title && <span className="text-red-500 text-sm mt-1 block">{errors.title}</span>}
            </div>

            <div>
              <label htmlFor="author" className="block text-sm font-medium text-gray-700 mb-2">
                Author *
              </label>
              <input
                type="text"
                id="author"
                name="author"
                value={values.author}
                onChange={handleChange}
                onBlur={handleBlur}
                placeholder="Enter the author's name"
                className={`w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 ${
                  errors.author ? 'border-red-500' : 'border-gray-300'
                }`}
              />
              {errors.author && <span className="text-red-500 text-sm mt-1 block">{errors.author}</span>}
            </div>

            <div>
              <label htmlFor="publicationDate" className="block text-sm font-medium text-gray-700 mb-2">
                Publication Date *
              </label>
              <input
                type="date"
                id="publicationDate"
                name="publicationDate"
                value={values.publicationDate}
                onChange={handleChange}
                onBlur={handleBlur}
                className={`w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 ${
                  errors.publicationDate ? 'border-red-500' : 'border-gray-300'
                }`}
              />
              {errors.publicationDate && <span className="text-red-500 text-sm mt-1 block">{errors.publicationDate}</span>}
            </div>

            <div>
              <label htmlFor="description" className="block text-sm font-medium text-gray-700 mb-2">
                Description *
              </label>
              <textarea
                id="description"
                name="description"
                value={values.description}
                onChange={handleChange}
                onBlur={handleBlur}
                placeholder="Provide a detailed description of the book..."
                rows="6"
                className={`w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 resize-vertical ${
                  errors.description ? 'border-red-500' : 'border-gray-300'
                }`}
              />
              <div className="text-right text-sm text-gray-500 mt-1">
                {values.description.length}/2000 characters
              </div>
              {errors.description && <span className="text-red-500 text-sm mt-1 block">{errors.description}</span>}
            </div>

            <div className="flex gap-4 justify-end">
              <button
                type="button"
                onClick={handleCancel}
                className="bg-gray-500 hover:bg-gray-600 disabled:bg-gray-400 text-white px-6 py-2 rounded-md font-medium transition-colors duration-200 disabled:cursor-not-allowed"
                disabled={loading}
              >
                Cancel
              </button>
              <button
                type="submit"
                className="bg-green-600 hover:bg-green-700 disabled:bg-gray-400 text-white px-6 py-2 rounded-md font-medium transition-colors duration-200 disabled:cursor-not-allowed flex items-center gap-2"
                disabled={loading}
              >
                {loading ? (
                  <LoadingSpinner size="small" text="" />
                ) : (
                  isEditing ? 'Update Book' : 'Add Book'
                )}
              </button>
            </div>
          </form>
        </div>
      </div>
    </Layout>
  );
};

export default AddEditBookPage;
*/