import React, { useState } from 'react';

function SearchBooks() {
  const [query, setQuery] = useState('');
  const [books, setBooks] = useState([]);

  const handleSearch = async () => {
    try {
      const response = await fetch(`http://localhost:8000/search?query=${query}`);
      const data = await response.json();
      setBooks(data.results || []);
    } catch (error) {
      console.error("Error fetching books:", error);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 font-sans text-gray-900">
      <nav className="bg-white border-b py-4 px-8 mb-10 shadow-sm">
        <h1 className="text-2xl font-bold text-blue-600">BookHive AI</h1>
      </nav>

      <div className="max-w-4xl mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-extrabold mb-4">Find your next favorite book.</h2>
          <p className="text-gray-500 text-lg">Powered by AI Semantic Search</p>
        </div>

        <div className="flex bg-white p-2 rounded-2xl shadow-lg border border-gray-100 mb-12">
          <input 
            type="text" 
            className="flex-1 px-6 py-4 outline-none text-lg rounded-l-xl"
            placeholder="Search by title, author, or vibe..." 
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
          <button 
            onClick={handleSearch}
            className="bg-blue-600 hover:bg-blue-700 text-white font-bold px-8 py-4 rounded-xl transition-all"
          >
            Search
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pb-20">
          {books.map((book) => (
            <div key={book.index} className="bg-white p-6 rounded-xl border border-gray-100 shadow-sm hover:shadow-md transition-shadow">
              <span className="text-xs font-bold text-blue-500 uppercase tracking-wider">{book.genre}</span>
              <h3 className="text-xl font-bold mt-1">{book.book_name}</h3>
              <p className="text-gray-600 mb-4">by {book.author}</p>
              <div className="flex justify-between items-center mt-auto">
                <span className="text-lg font-bold text-gray-900">${book.sale_price}</span>
                <button className="text-sm bg-gray-100 hover:bg-gray-200 px-4 py-2 rounded-lg font-semibold">
                  View Details
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default SearchBooks;