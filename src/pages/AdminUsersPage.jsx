import { useEffect, useState } from 'react';
import api from '../services/api';

export default function AdminUsersPage() {
  const [users, setUsers] = useState([]);
  const [form, setForm] = useState({ name: '', email: '', password: '' });
  const load = async () => setUsers((await api.get('/users')).data);
  useEffect(() => { load(); }, []);
  const create = async () => { await api.post('/users', { ...form, role: 'student' }); setForm({ name:'',email:'',password:'' }); load(); };

  return <div className="space-y-3"><div className="bg-white p-4 rounded grid grid-cols-3 gap-2"><input className="border p-2" placeholder="Name" value={form.name} onChange={(e)=>setForm({...form,name:e.target.value})}/><input className="border p-2" placeholder="Email" value={form.email} onChange={(e)=>setForm({...form,email:e.target.value})}/><input className="border p-2" placeholder="Password" value={form.password} onChange={(e)=>setForm({...form,password:e.target.value})}/><button onClick={create} className="bg-blue-600 text-white p-2 rounded">Create Student</button></div><div>{users.map(u=><p key={u._id}>{u.name} - {u.email} ({u.role})</p>)}</div></div>;
}
