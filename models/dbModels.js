import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
    FirstName: String,
    LastName:String,
    Email:String,
    Phone:Number,
    Age:Number

})
const User = mongoose.models.User || mongoose.model("User",userSchema)
export default User;