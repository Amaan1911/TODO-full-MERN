import mongoose from "mongoose"
import validator  from "validator"

export const UserSchema = new mongoose.Schema({
    name : {
        type: String,
        required: true,
        max: 20,
        min : 2,
    },
    email : {
        type : String,
        required: true,
        unique : true,
        validate :{
        validator: (value) => validator.isEmail(value),
        message: "Valid Email Required"
    }
},
    password : {
        type: String,
        required: true,
        min : 6,
        validate : {
            validator: (value) => validator.isStrongPassword(value),
            message: "Enter a Strong Password"
       ,
     }
    }
},
{
    timestamps: true
}

)

const User = mongoose.model("User",UserSchema)

export default User;