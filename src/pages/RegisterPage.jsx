import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../services/api';

export default function RegisterPage() {
  const [form, setForm] = useState({ name: '', email: '', password: '' });
  const navigate = useNavigate();
  const submit = async (e) => {
    e.preventDefault();
    await api.post('/auth/register', form);
    navigate('/login');
  };
  return <div className="min-h-screen flex items-center justify-center"><form onSubmit={submit} className="bg-white p-6 rounded shadow w-80 space-y-3"><h1 className="text-xl font-bold">Register</h1><input className="w-full border p-2" placeholder="Name" onChange={(e)=>setForm({...form,name:e.target.value})}/><input className="w-full border p-2" placeholder="Email" onChange={(e)=>setForm({...form,email:e.target.value})}/><input type="password" className="w-full border p-2" placeholder="Password" onChange={(e)=>setForm({...form,password:e.target.value})}/><button className="w-full bg-green-600 text-white p-2 rounded">Register</button></form></div>;
}
