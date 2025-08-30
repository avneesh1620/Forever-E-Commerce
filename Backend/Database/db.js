import mongoose from "mongoose";

const connectDB = async() => {
    try {
        await mongoose.connect(`${process.env.MONGO_URL}/E-Commerce`)
        console.log("Database Connected Successfully")
    } catch (error) {
        console.log("Error while Connecting Database")
        console.log(error)
    }
}


export default connectDB