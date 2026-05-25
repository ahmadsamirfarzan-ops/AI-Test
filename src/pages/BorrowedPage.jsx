import { useEffect, useState } from 'react';
import api from '../services/api';

export default function BorrowedPage({ user }) {
  const [items, setItems] = useState([]);
  const load = async () => {
    const { data } = await api.get('/borrowed');
    setItems(data);
  };
  useEffect(() => { load(); }, []);
  const returnBook = async (id) => { await api.post(`/return/${id}`); load(); };

  return <div className="space-y-3">{items.map((item)=><div className="bg-white p-3 rounded" key={item._id}><p>{item.book?.title} - {item.status}</p>{item.status==='borrowed' && (user.role==='admin' || user.role==='student') && <button className="bg-emerald-600 text-white px-3 py-1 rounded" onClick={()=>returnBook(item.book._id)}>Return</button>}</div>)}</div>;
}
