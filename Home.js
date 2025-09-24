import React, {useEffect, useState} from 'react';
import axios from 'axios';

export default function Home(){
  const [books, setBooks] = useState([]);
  useEffect(()=>{
    axios.get('http://localhost:5000/api/books')
      .then(res => setBooks(res.data))
      .catch(err => console.error(err));
  },[]);
  return (
    <div>
      <h2>📚 Book Store</h2>
      {books.length===0 && <p>No books yet.</p>}
      {books.map(b=>(
        <div key={b._id} style={{border:'1px solid #eee', padding:10, marginBottom:10}}>
          <h3>{b.title}</h3>
          <p>by {b.author}</p>
          <p>₹{b.price}</p>
          <p>{b.description}</p>
        </div>
      ))}
    </div>
  );
}
