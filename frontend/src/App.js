import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import SearchBooks from './SearchBooks'; // Import the new file here

function App() {
  return (
    <Router>
      <Routes>
        {/* Now the element is just the component tag */}
        <Route path="/" element={<SearchBooks />} />
        <Route path="/search" element={<SearchBooks />} />
      </Routes>
    </Router>
  );
}

export default App;