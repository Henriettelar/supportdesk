import Employee from '../models/employee.js';

export async function getEmployeeById(id){
    return await Employee.findById(id);
}