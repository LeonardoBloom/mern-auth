import { Request, Response } from "express"
import { hashPassword, comparePassword } from "../helpers/auth";
import jwt from 'jsonwebtoken'

import User from "../models/user";

export const test = (req: Request, res: Response) => {
    console.log("I was touched");
    res.json("yes yes yes");
}

// REGISTER USER ENDPOINT
export const registerUser = async (req: Request, res: Response) => {
    
    try {
        const {name, email, password} = req.body; 
        // we need a middlware or this information will give us an error
        if(!name) {
            return res.json({
                error: 'Name is Required'
            })
        };
        if( !password || password.length < 5 ) {
            return res.json({
                error: "Password is missing + 5 chars long"
            })
        };
        
        const exist = await User.findOne({email})
        if (exist) {
            return res.json({
                error: 'Email is already registered to a user'
            })
        }

        const hashedPassword = await hashPassword(password)
        // create user in database
        const user = await User.create({
            name,
            email,
            password: hashedPassword
        })

        return res.json(user);

    } catch (error) {
        console.log(error)
    }

}


// LOGIN USER ENDPOINT
export const loginUser = async (req: Request, res: Response) => {

    try {
        const {email, password} = req.body;

        // check if user exists
        const user = await User.findOne({email})
        if (!user) {
            return res.json({
                error: "No user found"
            })
        }

        // check if passwords match
        const match = await comparePassword(password, user.password)
        if (match) {
            // assign jsonwebtoken = cookie to track throughout website
            // res.json('passwords match')
            jwt.sign({ 
                email: user.email, 
                id: user._id, 
                name: user.name
            }, process.env.JWT_SECRET as string, {}, (err, token) => {
                if (err) throw err;
                res.cookie('token', token).json(user)
            })
        } else {
            res.json({
                error: 'Password is incorrect'
            })
        }

    } catch (error) {
        
    }

}



export const getUserProfile = async (req: Request, res: Response) => {

    const {token} = req.cookies;

    if (token) {
        jwt.verify(token, 
            process.env.JWT_SECRET as string, {}, (err, user) => {
            if (err) return res.status(401).json(null);
            res.json(user)
        })
    } else {
        return res.status(401).json(null);
    }
}

export const logout = (req: Request, res: Response) => {
  res.clearCookie("token", {
    httpOnly: true,
    secure: true,   // set same as when cookie was created
    sameSite: "strict",
    path: "/"       // must match cookie path
  });
  res.status(200).json({ message: "Logged out" });
};

