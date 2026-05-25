import { useEffect, useState } from 'react';
import api from '../services/api';

export default function BooksPage({ user }) {
  const [books, setBooks] = useState([]);
  const [q, setQ] = useState('');
  const [form, setForm] = useState({ title:'', author:'', category:'', isbn:'', quantity:1, availableCopies:1 });

  const load = async () => {
    const { data } = await api.get('/books', { params: { q } });
    setBooks(data.items || data);
  };
  useEffect(() => { load(); }, [q]);

  const borrow = async (id) => { await api.post(`/borrow/${id}`); load(); };
  const addBook = async () => { await api.post('/books', form); setForm({ title:'', author:'', category:'', isbn:'', quantity:1, availableCopies:1 }); load(); };

  return <div className="space-y-4"><div className="flex gap-2"><input className="border p-2" placeholder="Search" onChange={(e)=>setQ(e.target.value)}/></div>
  {user?.role==='admin' && <div className="grid grid-cols-2 gap-2 bg-white p-3 rounded"><input className="border p-2" placeholder="Title" value={form.title} onChange={e=>setForm({...form,title:e.target.value})}/><input className="border p-2" placeholder="Author" value={form.author} onChange={e=>setForm({...form,author:e.target.value})}/><input className="border p-2" placeholder="Category" value={form.category} onChange={e=>setForm({...form,category:e.target.value})}/><input className="border p-2" placeholder="ISBN" value={form.isbn} onChange={e=>setForm({...form,isbn:e.target.value})}/><button onClick={addBook} className="bg-blue-600 text-white rounded p-2">Add Book</button></div>}
  <div className="grid md:grid-cols-2 gap-3">{books.map(b=><div key={b._id} className="bg-white p-4 rounded shadow"><h3 className="font-semibold">{b.title}</h3><p>{b.author} - {b.category}</p><p>Available: {b.availableCopies}</p>{user?.role!=='admin' && <button disabled={b.availableCopies<1} onClick={()=>borrow(b._id)} className="mt-2 bg-indigo-600 text-white p-2 rounded disabled:bg-gray-400">Borrow</button>}</div>)}</div></div>;
}
