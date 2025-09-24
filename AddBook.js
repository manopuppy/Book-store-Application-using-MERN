import React, {useState} from 'react';
import axios from 'axios';

export default function AddBook(){
  const [title,setTitle]=useState('');
  const [author,setAuthor]=useState('');
  const [price,setPrice]=useState('');
  const [description,setDescription]=useState('');

  const handle = async () => {
    try {
      await axios.post('http://localhost:5000/api/books', { title, author, price, description });
      alert('Book added');
      setTitle(''); setAuthor(''); setPrice(''); setDescription('');
    } catch (err) {
      alert('Failed to add book');
    }
  };

  return (
    <div>
      <h2>Add Book</h2>
      <input placeholder="Title" value={title} onChange={e=>setTitle(e.target.value)} /><br/>
      <input placeholder="Author" value={author} onChange={e=>setAuthor(e.target.value)} /><br/>
      <input placeholder="Price" value={price} onChange={e=>setPrice(e.target.value)} type="number" /><br/>
      <textarea placeholder="Description" value={description} onChange={e=>setDescription(e.target.value)}></textarea><br/>
      <button onClick={handle}>Add</button>
    </div>
  );
}
