import { model, Schema, SchemaTypes } from "mongoose";

const userSchema = new Schema({
    name: { type: SchemaTypes.String, require: true},
    email: { type: SchemaTypes.String, require: true, unique: true},
    password: { type: SchemaTypes.String, require: true},

})

const User = model('User', userSchema);

export default User;