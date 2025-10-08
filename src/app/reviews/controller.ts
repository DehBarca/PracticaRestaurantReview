import { Request, Response } from "express";
import Review from "./model";

export const createReview = async(req: Request, res: Response) =>{
    const userId =req.user!.id;
    const {restaurantId, reviewText, rate} = req.body;

    try {
        const newReview = new Review({userId, restaurantId, reviewText, rate});
        await newReview.save();

        return res.status(201).json({newReview: newReview});
    } catch (e) {
        return res.status(500).json({error: e});
    }
}