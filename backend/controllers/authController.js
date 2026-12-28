import User from "../models/User.js";
import argon2 from "argon2";

async function register(req, res) {
    try{
        const {name, email, password} = req.body;
        // check if email exists
        const normalizedEmail = email.trim().toLowerCase();
        const normalizedName = name.trim();
        const user = await User.findOne({email: normalizedEmail});
        if(user){
            console.log("user exists");
            return res.status(409).json({
                message: "Email already registered, try logging in!"
            });
        }
        // if email doesnt already exist
        const hash = await argon2.hash(password);

        const createdUser = await User.create({
            name: normalizedName,
            email: normalizedEmail,
            passwordHash: hash
        });

        await new Promise((resolve, reject) => {
            req.session.regenerate((err) => {
                if(err) reject(err);
                else resolve();
            });
        });

        req.session.userId = createdUser._id;
       
        await new Promise((resolve, reject) => {
            req.session.save(err => {
            if (err) reject(err);
                else resolve();
            });
        });

        res.status(201).json({
            message: "User registration completed",
            user: {
                id: createdUser._id,
                name: createdUser.name,
                email: createdUser.email
            }
        }); 


    } catch(err) {
        console.log(err);
        if (err.code === 11000) {
            return res.status(409).json({message: "Email already registered"});
        }

        return res.status(500).json({message: "Internal server error"});
    }
}

async function login(req, res) {
    const {email, password} = req.body;
    const normalizedEmail = email.trim().toLowerCase();
    // find user in database, extract hashed password
    const user = await User.findOne({email: normalizedEmail});
    if(!user) {
        return res.status(401).json({message: "email doesn't exist, try registring first"});
    }
    // verify password
    const hashedPassword = user.passwordHash;
    if(await argon2.verify(hashedPassword, password))  {
        await new Promise((resolve, reject) => {
            req.session.regenerate((err) => {
                if(err) reject(err);
                else resolve();
            });
        });

        req.session.userId = user._id;
       
        await new Promise((resolve, reject) => {
            req.session.save(err => {
            if (err) reject(err);
                else resolve();
            });
        });
        res.status(200).json({
            message: "login successfull", 
            user: {
                id: user._id,
                name: user.name,
                email: user.email}
            });
    
    }
    else{
        return res.status(401).json({message: "Invalid email or password"});
    }
}

function logout(req, res) {
    // MongoDB session deleted
    req.session.destroy((err) => {
        if(err) {
            return res.status(500).json({ message: "Logout failed"});
        }
    });
    // Browser cookie removed
    res.clearCookie("connect.sid", { path: "/" });
    return res.status(200).json({message: "Logged out successfully"});
}

async function getCurrentUser(req, res) {
    try{
        const user = await User.findById(req.session.userId);
        if (!user) {
            return res.status(401).json({message: "User no longer exists. Please log in again."});
        }
        return res.status(200).json({
            id: user._id,
            name: user.name,
            email: user.email
        });
    } catch(err) {
        return res.status(500).json({message: "Internal servor error"})
    }

}


export {register, login, logout, getCurrentUser};