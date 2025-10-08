import { Request, Response} from "express";
import User from "./model";
import bcrypt from 'bcrypt';
import  jwt from "jsonwebtoken";

export function getUsers(req: Request, res: Response){
    console.log('User: ', req.user);
    res.send([]);
}

export const createUser = async(req: Request, res: Response) => {
    const {name, email, password} = req.body;
    try {
        const hashPassword = await bcrypt.hash(password, 10);
        const newUser = new User({name, email, password: hashPassword});
        await newUser.save();
        return res.status(201).json({newUser: newUser});
    } catch (e) {
        return res.status(500).json({error: 'Server error: ', e})
    }
}

export const login = async(req: Request, res: Response) => {
    const {email, password} = req.body;
    try {
        const user = await User.findOne({email});
        if(!user) return res.status(401).json({error: "Invalid Credentials"});

        const isValid = await bcrypt.compare(password, user.password!);
        if (!isValid) return res.status(401).json({error: 'Invalid Credentials'});

        const token = jwt.sign({id: user._id, email: user.email}, process.env.JWT_SECRET!, {expiresIn: '1h'});

        return res.status(200).json({token: token, user: user});
    } catch (e) {
        return res.status(500).json({error: 'Server error: ', e})
    }
}

export const deleteUser = async(req: Request, res: Response) => {
    const userId = req.params.userId;
    try {
        const deletedUser = await User.findByIdAndDelete(userId)
        return res.status(201).json({deletedUser: deletedUser});
    } catch (e) {
        return res.status(500).json({error: 'Server error: ', e})
    }
}

export const getReviews = async(req: Request, res: Response) => {
    const userId = req.user?.id;

    try {
        const reviews = await User.find({userId: userId});
        return res.status(200).json({reviews: reviews});
    } catch (e) {
        return res.status(500).json({error: 'Server error: ', e})
    }
}