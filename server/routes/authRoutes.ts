import express from "express";
import cors from 'cors';
import { test, registerUser, loginUser, getUserProfile, logout } from "../controllers/authController";

const router = express.Router();


// middleware
router.use(
    cors({
        credentials: true,
        origin: 'http://localhost:5173'
    })
)

// router.get('/', test);
router.get('/userProfile', getUserProfile);
router.post('/register', registerUser);
router.post('/login', loginUser);
router.post('/logout', logout);

export default router;