import { useState, useEffect } from 'react';

export default function EmployeeForm({ onSubmit, employee, onCancel }) {
  const [form, setForm] = useState({ name: '', email: '', employeeId: '', position: '' });

  useEffect(() => {
    if (employee) setForm(employee);
  }, [employee]);

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit(form);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-2">
      <input
        type="text"
        placeholder="Employee ID"
        value={form.employeeId}
        className="border p-2 w-full rounded"
        onChange={(e) => setForm({ ...form, employeeId: e.target.value })}
      />
      <input
        type="text"
        placeholder="Name"
        value={form.name}
        className="border p-2 w-full rounded"
        onChange={(e) => setForm({ ...form, name: e.target.value })}
      />
      <input
        type="email"
        placeholder="Email"
        value={form.email}
        className="border p-2 w-full rounded"
        onChange={(e) => setForm({ ...form, email: e.target.value })}
      />
      <input
        type="text"
        placeholder="Position"
        value={form.position}
        className="border p-2 w-full rounded"
        onChange={(e) => setForm({ ...form, position: e.target.value })}
      />
      <div className="flex gap-2">
        <button className="bg-blue-500 text-white p-2 rounded">Save</button>
        <button type="button" onClick={onCancel} className="bg-gray-400 text-white p-2 rounded">
          Cancel
        </button>
      </div>
    </form>
  );
}
