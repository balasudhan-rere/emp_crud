import Employee from '../models/Employee.js';


export const getEmployees = async (req, res) => {
try {
const { q } = req.query;
const filter = q
? { $or: [
{ name: new RegExp(q, 'i') },
{ email: new RegExp(q, 'i') },
{ employeeId: new RegExp(q, 'i') },
{ department: new RegExp(q, 'i') }
] }
: {};
const employees = await Employee.find(filter).sort({ createdAt: -1 });
res.json(employees);
} catch (err) {
res.status(500).json({ message: 'Server error', error: err.message });
}
};


export const createEmployee = async (req, res) => {
try {
const { name, employeeId, email, department, role, salary } = req.body;
if (!name || !employeeId || !email) return res.status(400).json({ message: 'name, employeeId, email required' });


const exists = await Employee.findOne({ employeeId });
if (exists) return res.status(409).json({ message: 'Employee ID already exists' });


const emp = await Employee.create({ name, employeeId, email, department, role, salary });
res.status(201).json(emp);
} catch (err) {
res.status(500).json({ message: 'Server error', error: err.message });
}
};


export const updateEmployee = async (req, res) => {
try {
const { id } = req.params;
const updated = await Employee.findByIdAndUpdate(id, req.body, { new: true });
if (!updated) return res.status(404).json({ message: 'Employee not found' });
res.json(updated);
} catch (err) {
res.status(500).json({ message: 'Server error', error: err.message });
}
};


export const deleteEmployee = async (req, res) => {
try {
const { id } = req.params;
const deleted = await Employee.findByIdAndDelete(id);
if (!deleted) return res.status(404).json({ message: 'Employee not found' });
res.json({ message: 'Deleted', id });
} catch (err) {
res.status(500).json({ message: 'Server error', error: err.message });
}
};


export const getEmployeeById = async (req, res) => {
try {
const { id } = req.params;
const emp = await Employee.findById(id);
if (!emp) return res.status(404).json({ message: 'Employee not found' });
res.json(emp);
} catch (err) {
res.status(500).json({ message: 'Server error', error: err.message });
}
};