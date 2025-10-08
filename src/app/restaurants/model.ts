import { model, Schema, SchemaTypes } from "mongoose";

const restaurantsSchema = new Schema({
    name: {
        type: SchemaTypes.String, required: true, unique: true
    },
    description: {
        type: SchemaTypes.String
    }

})

const Restaurant = model('Restaurant', restaurantsSchema);
export default Restaurant;