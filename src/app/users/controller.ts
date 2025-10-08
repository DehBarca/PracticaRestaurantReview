import { Request, Response} from "express";
import User from "./model";
import bcrypt from 'bcrypt';
import  jwt from "jsonwebtoken";
import Status from "../interfaces/Status";

export const getUsers = async (req: Request, res: Response) => {
    try{
        const users = await User.find();
        return res.status(Status.SUCCESS).json({users: users});
    }catch(e){
        return res.status(Status.INTERNAL_ERROR).json({error: e});
    }

}

export const createUser = async(req: Request, res: Response) => {
    const {name, email, password} = req.body;
    try {
        const exists = await User.findOne({email: email});
        if(exists) return res.status(Status.CONFLICT).json({error: 'You already have an account'});
        const hashPassword = await bcrypt.hash(password, 10);
        const newUser = new User({name, email, password: hashPassword});
        await newUser.save();
        return res.status(Status.CREATED).json({newUser: newUser});
    } catch (e) {
        return res.status(Status.INTERNAL_ERROR).json({error: 'Server error: ', e})
    }
}

export const login = async(req: Request, res: Response) => {
    const {email, password} = req.body;
    try {
        const user = await User.findOne({email});
        if(!user) return res.status(Status.UNAUTHORIZED).json({error: "Invalid Credentials"});

        const isValid = await bcrypt.compare(password, user.password!);
        if (!isValid) return res.status(Status.UNAUTHORIZED).json({error: 'Invalid Credentials'});

        const token = jwt.sign({id: user._id, email: user.email}, process.env.JWT_SECRET!, {expiresIn: '1h'});

        return res.status(Status.SUCCESS).json({token: token, user: user});
    } catch (e) {
        return res.status(Status.INTERNAL_ERROR).json({error: 'Server error: ' + e})
    }
}

export const deleteUser = async(req: Request, res: Response) => {
    const userId = req.params.userId;
    try {
        const deletedUser = await User.findByIdAndDelete(userId)
        if(!deletedUser) return res.status(Status.NOT_FOUND).json({error: "User not found"});
        return res.status(Status.SUCCESS).json({deletedUser: deletedUser});
    } catch (e) {
        return res.status(Status.INTERNAL_ERROR).json({error: 'Server error: ' + e})
    }
}

