import { readFile } from 'node:fs/promises';
import { resolve } from 'node:path';
import { pathToFileURL } from 'node:url';
import mongoose from 'mongoose';
import Employee from '../src/models/employee.js';

const mongoUri = process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/supportdeskDB';

export async function loadEmployees() {
    const shouldDisconnect = mongoose.connection.readyState === 0;

    try {
        if (shouldDisconnect) {
            await mongoose.connect(mongoUri, { serverSelectionTimeoutMS: 5000 });
        }

        const data = await readFile(new URL('./employeeData.json', import.meta.url), 'utf8');
        const employees = JSON.parse(data);
        const operations = employees.map(({ employee_name }) => ({
            updateOne: {
                filter: { employee_name },
                update: { $setOnInsert: { employee_name } },
                upsert: true
            }
        }));

        return await Employee.bulkWrite(operations);
    } finally {
        if (shouldDisconnect) {
            await mongoose.disconnect();
        }
    }
}

if (process.argv[1] && pathToFileURL(resolve(process.argv[1])).href === import.meta.url) {
    try {
        const result = await loadEmployees();
        console.log(`Employee data loaded. Inserted ${result.upsertedCount} new employees.`);
    } catch (error) {
        console.error('Failed to load employee data:', error);
        process.exitCode = 1;
    }
}