import User from "../models/UserSchema.js";
import Todo from "../models/TodoSchema.js";
import bcrypt from "bcrypt"
import jwt from "jsonwebtoken"

const genToken=(user)=>{
    return jwt.sign({id: user._id},
        process.env.JWT_SECRET,
        {expiresIn: "1hr"}
    )
}

export const register = async(req,res)=>{
    try {
        const {email, password, name} = req.body;
        if(!email || !password || !name)
            return res.status(400).json(({msg: "All fields required"}))

        const exists = await User.findOne({email})
        if(exists) return res.status(400).json({msg: "User already Exusts Try to Log In"})

            const hashed = await bcrypt.hash(password,10)
            const user = User.create({name,email,password:hashed})

            const token = genToken(user)
            res.json({
                success: true,
                token,
                user:{id: (await user)._id, name : (await user).name, email: (await user).email }
            })

    } catch (error) {
        res.status(400).json({msg: error.message})
    }
}

export const login = async(req,res)=>{
    try {
        
    
    const {email,password} = req.body;
    const user = await User.findOne({email})
    if(!user) return res.status(400).json({msg:"User not Found, Register first"})

    const match = await bcrypt.compare(password,user.password)
    if(!match) return res.json(400).json({msg: "Invalid Credentials"})

        const token = genToken(user)
        res.json({
            success: true,
            token,
            user : {id: user._id, name : user.name, email: user.email, role: user.role},
        })
    } catch (error) {
        return res.status(400).json({msg: error.message})
        
    }

}

export const getAllTodo = async (req, res) => {
    try {
      const todos = await Todo.find({ userId: req.user.id });
      res.status(200).json(todos);
    } catch (err) {
      res.status(500).json({ msg: err.message });
    }
  };

  