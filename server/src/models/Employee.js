import mongoose from 'mongoose';


const employeeSchema = new mongoose.Schema(
{
name: { type: String, required: true, trim: true },
employeeId: { type: String, required: true, unique: true, trim: true },
email: { type: String, required: true, lowercase: true, trim: true },
department: { type: String, default: 'General' },
role: { type: String, default: 'Staff' },
salary: { type: Number, default: 0 }
},
{ timestamps: true }
);


export default mongoose.model('Employee', employeeSchema);