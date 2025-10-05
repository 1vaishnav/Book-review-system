// src/pages/Home.jsx
import React from "react";

const books = [
  { id: 1, title: "The Great Gatsby", author: "F. Scott Fitzgerald", rating: 4.5 },
  { id: 2, title: "1984", author: "George Orwell", rating: 4.8 },
  { id: 3, title: "To Kill a Mockingbird", author: "Harper Lee", rating: 4.7 },
  { id: 4, title: "Pride and Prejudice", author: "Jane Austen", rating: 4.6 },
  { id: 5, title: "The Hobbit", author: "J.R.R. Tolkien", rating: 4.9 },
];

const reviews = [
  { id: 1, book: "1984", user: "Alice", text: "Amazing dystopian novel!", rating: 5 },
  { id: 2, book: "The Hobbit", user: "Bob", text: "Loved the adventure!", rating: 4 },
  { id: 3, book: "The Great Gatsby", user: "Charlie", text: "Classic story of love & greed.", rating: 5 },
];

const Home = () => {
  return (
    <div className="space-y-16">
      {/* Hero Section */}
      <section className="bg-blue-600 text-white py-20 px-6 text-center rounded-lg shadow-md">
        <h1 className="text-4xl font-bold mb-4">Welcome to BookHub</h1>
        <p className="text-lg max-w-2xl mx-auto">
          Discover, review, and share your favorite books. Join our community of book lovers today!
        </p>
      </section>

      {/* Popular Books Section */}
      <section>
        <h2 className="text-2xl font-bold mb-6 text-gray-800">Popular Books</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6">
          {books.map((book) => (
            <div key={book.id} className="bg-white shadow-md rounded-lg p-4 hover:shadow-xl transition-shadow cursor-pointer">
              <div className="h-40 bg-gray-200 rounded-md mb-4 flex items-center justify-center text-gray-400">
                Book Cover
              </div>
              <h3 className="font-semibold text-lg">{book.title}</h3>
              <p className="text-gray-600 text-sm">{book.author}</p>
              <p className="text-yellow-500 mt-2">⭐ {book.rating}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Latest Reviews Section */}
      <section>
        <h2 className="text-2xl font-bold mb-6 text-gray-800">Latest Reviews</h2>
        <div className="space-y-4">
          {reviews.map((review) => (
            <div key={review.id} className="bg-white shadow rounded-lg p-4 hover:shadow-lg transition-shadow">
              <p className="text-gray-800">
                <span className="font-semibold">{review.user}</span> on <span className="font-semibold">{review.book}</span>:
              </p>
              <p className="text-gray-600 mt-1">{review.text}</p>
              <p className="text-yellow-500 mt-2">⭐ {review.rating}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default Home;
