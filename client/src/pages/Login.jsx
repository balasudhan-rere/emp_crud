import { useState } from 'react';
import API from '../api';
import { useNavigate, Link } from 'react-router-dom';


export default function Login() {
const [form, setForm] = useState({ email: '', password: '' });
const [error, setError] = useState('');
const navigate = useNavigate();


const handleSubmit = async (e) => {
e.preventDefault();
try {
const { data } = await API.post('/auth/login', form);
localStorage.setItem('token', data.token);
navigate('/dashboard');
} catch (err) {
setError(err.response?.data?.msg || 'Login failed');
}
};


return (
<div className="flex h-screen items-center justify-center bg-gray-100">
<form onSubmit={handleSubmit} className="bg-white p-6 rounded-xl shadow-md w-96">
<h2 className="text-2xl font-bold mb-4">Login</h2>
{error && <p className="text-red-500 text-sm mb-2">{error}</p>}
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
<button className="bg-blue-500 text-white p-2 w-full rounded">Login</button>
<p className="mt-2 text-sm">No account? <Link to="/register" className="text-blue-600">Register</Link></p>
</form>
</div>
);
}