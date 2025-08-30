import User from '../Models/userModel.js'
import validator from 'validator'
import bcrypt from 'bcrypt'
import jwt from 'jsonwebtoken'


const createToken = (id) => {
    return jwt.sign({id}, process.env.JWT_SECRET)
}


//API to Register the User
export const registerUser = async(req, res) => {
    try {
        const {name, email, password} = req.body

        const exists = await User.findOne({email})
        
        if(exists){
            return res.json({
                message: "User Already Exists",
                success: false,
            })
        }

        //validate email format and a strong password
        if(!validator.isEmail(email)){
            return res.json({
                success: false,
                message: "Please Enter a Valid Email",
            })
        }

        if(password.length < 8){
            return res.json({
                success: false,
                message: "Please Enter a Strong Password",
            })
        }

        //hashing user Password
        const hashedPassword = await bcrypt.hash(password, 10)

        const newUser = new User({
            name,
            email,
            password: hashedPassword,
        })

        const user = await newUser.save()

        const token = createToken(user._id)

        res.json({
            success: true,
            message: "User Registered Successfully",
            token,
        })

    } catch (error) {
        res.json({
            success: false,
            message: error.message,
        })
    }
}



//API for User's Login
export const loginUser = async(req, res) => {
    try {
        const {email, password} = req.body

        const user = await User.findOne({email})

        if(!user){
            return res.json({
                success: false,
                message: "User Not Found",
            })
        }

        const isMatch = await bcrypt.compare(password, user.password)

        if(!isMatch){
            return res.json({
                success: false,
                message: "Invalid Password",
            })
        }

        const token = createToken(user._id)

        res.json({
            success: true,
            message: "Logged In Successfully",
            token,
        })

    } catch (error) {
        res.json({
            success: false,
            message: error.message,
        })
    }
}



//API for Admin Login
export const adminLogin = async(req, res) => {
    try {
        const {email, password} = req.body

        if(email === process.env.ADMIN_EMAIL && password === process.env.ADMIN_PASSWORD){
            const token = jwt.sign(email+password, process.env.JWT_SECRET)
            res.json({
                success: true,
                message: "Logged In Successfully",
                token,
            })
        }
        else{
            res.json({
                success: false,
                message: "Invalid Message",
            })
        }
    } catch (error) {
        res.json({
            success: false,
            message: error.message,
        })
    }
}