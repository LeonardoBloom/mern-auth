import mongoose from 'mongoose'
import dotenv from 'dotenv';

dotenv.config();

const db = () => { 
    mongoose.connect(process.env.MONGO_URL as string)
    .then(() => console.log("Database Connected"))
    .catch((err) => console.log("Database not connected", err))
}

export default db;