import { Request, Response } from 'express';
import Review from './model';
import Status from '../interfaces/Status';

export const createReview = async (req: Request, res: Response) => {
	const userId = req.user!.id;
	const { restaurantId, reviewText, rate } = req.body;

	try {
        const exists = await Review.findOne({restaurantId: restaurantId, userId: userId});
        if(exists) return res.status(Status.CONFLICT).json({error: 'You had already reviewed it', reviewId: exists._id});
		const newReview = new Review({ userId, restaurantId, reviewText, rate });
		await newReview.save();

		return res.status(201).json({ newReview: newReview });
	} catch (e) {
		return res.status(500).json({ error: e });
	}
};

export const getMyReviews = async (req: Request, res: Response) => {
    const userId = req.user!.id;
    try{
        const myReviews = await Review.find({userId: userId});
        if(myReviews.length === 0) return res.status(Status.SUCCESS).json({message: "You haven't posted any review"});
        return res.status(Status.SUCCESS).json({myReviews: myReviews});
    }catch(e){
        return res.status(Status.INTERNAL_ERROR).json({error: e});
    }
}

export const getAllReviews = async (req: Request, res: Response) => {
    try{
        const allReviews = await Review.find();
        return res.status(Status.SUCCESS).json({allReviews: allReviews});
    }catch(e){
        return res.status(Status.INTERNAL_ERROR).json({error: e});
    }
}
