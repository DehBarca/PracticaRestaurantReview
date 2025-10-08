import { Request, Response } from "express";
import Restaurant from "./model";
import Review from "../reviews/model";

export const createRestaurant = async(req: Request, res: Response) => {
    const {name, description} = req.body;
    try {
        const newRestaurnat = new Restaurant({name, description});
        await newRestaurnat.save()
        return res.status(201).json({newRestaurant: newRestaurnat});
    } catch (e) {
        return res.status(500).json({error: e});
    }
}

export const getRestaurantReviews = async(req: Request, res: Response) => {
    const restaurantId = req.params.restaurantId
    try {
        const reviews = await Review.find({restaurantId: restaurantId});
        return res.status(200).json({reviews: reviews});
    } catch (e) {
        return res.status(500).json({error: e});
    }
}

export const getRestaurantByName = async(req: Request, res: Response) =>{
    const {name} = req.body;

    try {
        const restaurant = await Restaurant.find({name: name});
        if(!restaurant) return res.status(404).json({error: 'Restaurant not found'})

        return res.status(200).json({restaurant: restaurant})
    } catch (e) {
        return res.status(500).json({error: e});
    }
}

export const getRestaurants = async(req:Request, res:Response) =>{
    try {
        const restaurants = await Restaurant.find();
        return res.status(200).json({restaurants: restaurants});
    } catch (e) {
        return res.status(500).json({error: e});
    }
}