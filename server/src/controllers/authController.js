import bcrypt from 'bcryptjs';
import User from '../models/User.js';
import { generateToken } from '../utils/generateToken.js';


export const register = async (req, res) => {
try {
const { name, email, password } = req.body;
if (!name || !email || !password) return res.status(400).json({ message: 'All fields required' });


const exists = await User.findOne({ email });
if (exists) return res.status(409).json({ message: 'Email already registered' });


const hash = await bcrypt.hash(password, 10);
const user = await User.create({ name, email, password: hash });


const token = generateToken(user._id);
return res.status(201).json({
message: 'Registered successfully',
user: { id: user._id, name: user.name, email: user.email },
token
});
} catch (err) {
return res.status(500).json({ message: 'Server error', error: err.message });
}
};


export const login = async (req, res) => {
try {
const { email, password } = req.body;
const user = await User.findOne({ email });
if (!user) return res.status(401).json({ message: 'Invalid credentials' });


const match = await bcrypt.compare(password, user.password);
if (!match) return res.status(401).json({ message: 'Invalid credentials' });


const token = generateToken(user._id);
return res.json({
message: 'Logged in',
user: { id: user._id, name: user.name, email: user.email },
token
});
} catch (err) {
return res.status(500).json({ message: 'Server error', error: err.message });
}
};


export const me = async (req, res) => {
try {
// Return user id for demo. Could fetch user data from DB.
return res.json({ id: req.user.id });
} catch (err) {
return res.status(500).json({ message: 'Server error', error: err.message });
}
};


export const logout = async (_req, res) => {
// Stateless JWT: server can't truly "logout" tokens without blacklist.
return res.json({ message: 'Logged out (client should remove token)' });
};