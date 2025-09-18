import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import db from './db/db';
import cookieparser from 'cookie-parser'

// import routes
import authRoutes from './routes/authRoutes'

const app = express();
const PORT = 8000;

// connect to db here
db();

// middleware
app.use(express.json()) // will parse the data
app.use(cookieparser())
app.use(express.urlencoded({extended: false}))


app.use('/', authRoutes)

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`)
})