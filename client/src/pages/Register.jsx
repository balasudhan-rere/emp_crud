import { useState } from 'react';
import API from '../api';
import { useNavigate, Link } from "react-router-dom";


export default function Register() {
const [form, setForm] = useState({ name: '', email: '', password: '' });
const [error, setError] = useState('');
const navigate = useNavigate();


const handleSubmit = async (e) => {
e.preventDefault();
try {
const { data } = await API.post('/auth/register', form);
localStorage.setItem('token', data.token);
navigate('/dashboard');
} catch (err) {
setError(err.response?.data?.msg || 'Register failed');
}
};


return (
<div className="flex h-screen items-center justify-center bg-gray-100">
<form onSubmit={handleSubmit} className="bg-white p-6 rounded-xl shadow-md w-96">
<h2 className="text-2xl font-bold mb-4">Register</h2>
{error && <p className="text-red-500 text-sm mb-2">{error}</p>}
<input
type="text"
placeholder="Name"
className="border p-2 w-full mb-3 rounded"
onChange={(e) => setForm({ ...form, name: e.target.value })}
/>
<input
type="email"
placeholder="Email"
className="border p-2 w-full mb-3 rounded"
onChange={(e) => setForm({ ...form, email: e.target.value })}
/>
<input
type="password"
placeholder="Password"
className="border p-2 w-full mb-3 rounded"
onChange={(e) => setForm({ ...form, password: e.target.value })}
/>
<button className="bg-green-500 text-white p-2 w-full rounded">Register</button>
<p className="mt-2 text-sm">Have account? <Link to="/" className="text-blue-600">Login</Link></p>
</form>
</div>
);
}