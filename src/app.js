import express, { urlencoded } from 'express'
const app = express();

import cors from 'cors'
import cookieParser from 'cookie-parser';

app.use(cors({
    origin: ['http://localhost:3000', 'http://localhost:8000'],
    credentials: true,
    methods: ['GET', 'POST', 'PUT', 'DELETE', 'PATCH', 'OPTIONS'],
    allowedHeaders: ['Content-Type', 'Authorization', 'Cookie']
}));

app.use(express.json({
    limit: "16kb"
}));

app.use(urlencoded({
    extended: true,
    limit: "16kb"
}));

app.use(express.static("public"))

app.use(cookieParser())

// Routes Import
// import userRouter from './routes/user.routes.js';

// Routes Declaration
// app.use("/api/v1/users", userRouter)


export default app