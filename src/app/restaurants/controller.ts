import { Request, Response } from "express";
import Restaurant from "./model";
import Review from "../reviews/model";
import Status from "../interfaces/Status";

export const createRestaurant = async(req: Request, res: Response) => {
    const {name, description} = req.body;
    try {
        const exists = await Restaurant.findOne({name: name});
        if(exists) return res.status(Status.CONFLICT).json({error: "There is another restaurant with that name"})
        const newRestaurnat = new Restaurant({name, description});
        await newRestaurnat.save()
        return res.status(Status.UNAUTHORIZED).json({newRestaurant: newRestaurnat});
    } catch (e) {
        return res.status(Status.INTERNAL_ERROR).json({error: e});
    }
}

export const getRestaurantReviews = async(req: Request, res: Response) => {
    const restaurantId = req.params.restaurantId
    try {
        const reviews = await Review.find({restaurantId: restaurantId});
        return res.status(Status.SUCCESS).json({reviews: reviews});
    } catch (e) {
        return res.status(Status.INTERNAL_ERROR).json({error: e});
    }
}

export const getRestaurantByName = async(req: Request, res: Response) =>{
    const {name} = req.body;

    try {
        const restaurant = await Restaurant.find({name: { $regex: name, $options: 'i'}});
        if(restaurant.length === 0) return res.status(Status.NOT_FOUND).json({error: 'Restaurant not found'})

        return res.status(Status.SUCCESS).json({restaurant: restaurant})
    } catch (e) {
        return res.status(Status.INTERNAL_ERROR).json({error: e});
    }
}

export const getRestaurants = async(req:Request, res:Response) =>{
    try {
        const restaurants = await Restaurant.find();
        if(restaurants.length === 0) return res.status(Status.SUCCESS).json({message: "There aren't restaurants yet"});
        return res.status(Status.SUCCESS).json({restaurants: restaurants});
    } catch (e) {
        return res.status(Status.INTERNAL_ERROR).json({error: e});
    }
}