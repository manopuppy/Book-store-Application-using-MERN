import React from 'react';
import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';
import Home from './pages/Home';
import AddBook from './pages/AddBook';

export default function App(){
  return (
    <BrowserRouter>
      <nav style={{padding:10, borderBottom:'1px solid #ddd'}}>
        <Link to="/" style={{marginRight:10}}>Home</Link>
        <Link to="/add-book">Add Book</Link>
      </nav>
      <div style={{padding:20}}>
        <Routes>
          <Route path="/" element={<Home/>} />
          <Route path="/add-book" element={<AddBook/>} />
        </Routes>
      </div>
    </BrowserRouter>
  );
}
