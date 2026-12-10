import mongoose from 'mongoose';

const employeeSchema = new mongoose.Schema({
    employee_name: {
        type: String,
        required: true,
        trim: true
    }
});

const Employee = mongoose.models.Employee || mongoose.model('Employee', employeeSchema, 'employees');

export default Employee;
