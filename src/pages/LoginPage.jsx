import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import api from '../services/api';

export default function LoginPage({ setUser }) {
  const [form, setForm] = useState({ email: '', password: '' });
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const submit = async (e) => {
    e.preventDefault();
    try {
      const { data } = await api.post('/auth/login', form);
      localStorage.setItem('token', data.token);
      localStorage.setItem('user', JSON.stringify(data.user));
      setUser(data.user);
      navigate('/');
    } catch {
      setError('Invalid credentials');
    }
  };

  return <div className="min-h-screen flex items-center justify-center"><form onSubmit={submit} className="bg-white p-6 rounded shadow w-80 space-y-3"><h1 className="text-xl font-bold">Login</h1>{error && <p className="text-red-500">{error}</p>}<input className="w-full border p-2" placeholder="Email" onChange={(e)=>setForm({...form,email:e.target.value})}/><input type="password" className="w-full border p-2" placeholder="Password" onChange={(e)=>setForm({...form,password:e.target.value})}/><button className="w-full bg-blue-600 text-white p-2 rounded">Login</button><Link to="/register" className="text-blue-600">Register</Link></form></div>;
}
