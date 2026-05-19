import mongoose from "mongoose";

const registerSchema = new mongoose.Schema({
    FullName: String,
    Designation:String,
    Email:String,
    Password:String

})
const Register = mongoose.models.Register || mongoose.model("Register",registerSchema)
export default Register;

