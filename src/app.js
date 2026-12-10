import express from 'express';
import mongoose from 'mongoose';
import morgan from 'morgan';

import ticketRouter from "./routes/ticketRouter.js";
import assignmentRouter from "./routes/assignmentRouter.js";

import { errorHandler } from "./middlewares/errorHandler.js";

//Forbindelse til mongoDB
await mongoose.connect(process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/supportdeskDB', { serverSelectionTimeoutMS: 5000});

const app = express();
app.use(morgan('dev'));
app.use(express.json());

app.use('/api/tickets', ticketRouter);
app.use('/api/assignments', assignmentRouter);

app.use(errorHandler);

export default app;