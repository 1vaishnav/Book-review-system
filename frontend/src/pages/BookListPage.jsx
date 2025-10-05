import React from 'react';

const BookListPage = () => {
  return (
    <div className="max-w-4xl mx-auto p-8">
      {/* Header */}
      <div className="text-center mb-8">
        <h1 className="text-3xl font-bold text-slate-800 mb-2">Discover Books</h1>
        <p className="text-gray-600">Explore our collection of amazing books</p>
      </div>

      {/* Search bar */}
      <div className="mb-8">
        <input
          type="text"
          placeholder="Search by title or author"
          className="w-full p-3 border border-gray-300 rounded-full focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
      </div>

      {/* Books grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {/* Example book cards */}
        <div className="p-4 border rounded shadow hover:shadow-lg transition">
          <h2 className="text-xl font-semibold mb-2">The Great Gatsby</h2>
          <p className="text-gray-600">F. Scott Fitzgerald</p>
        </div>

        <div className="p-4 border rounded shadow hover:shadow-lg transition">
          <h2 className="text-xl font-semibold mb-2">To Kill a Mockingbird</h2>
          <p className="text-gray-600">Harper Lee</p>
        </div>

        <div className="p-4 border rounded shadow hover:shadow-lg transition">
          <h2 className="text-xl font-semibold mb-2">1984</h2>
          <p className="text-gray-600">George Orwell</p>
        </div>

        {/* Add more cards as needed */}
      </div>

      {/* Pagination (UI only) */}
      <div className="flex justify-center items-center gap-2 mt-8">
        <button className="px-3 py-2 border border-gray-300 rounded hover:bg-gray-100">Previous</button>
        <button className="px-3 py-2 border border-gray-300 rounded bg-blue-600 text-white">1</button>
        <button className="px-3 py-2 border border-gray-300 rounded hover:bg-gray-100">2</button>
        <button className="px-3 py-2 border border-gray-300 rounded hover:bg-gray-100">Next</button>
      </div>
    </div>
  );
};

export default BookListPage;
