import express from 'express'
import dotenv from 'dotenv'
import cors from 'cors'
import connectDB from './Database/db.js'
import connectCloudinary from './Config/Cloudinary.js'

dotenv.config()

const app = express()

const port = process.env.PORT || 4000

connectCloudinary()

//using middlewares
app.use(express.json())
app.use(cors())

//importing user Routes
import userRoutes from './Routes/userRoutes.js'

//importing product routes
import productRoutes from './Routes/productRoutes.js'

//importing cart routes
import cartRoutes from './Routes/cartRoutes.js'

//importing order routes
import orderRoutes from './Routes/orderRoutes.js'

//using cart Routes
app.use('/api/cart', cartRoutes)

//using User Routes
app.use('/api/user', userRoutes)

//using Product Routes
app.use('/api/product', productRoutes)

//using Order Routes
app.use('/api/order', orderRoutes)

app.get('/', (req, res) => {
    res.send('Server is Running')
})


app.listen(port, () => {
    console.log(`Server is running on http://localhost:${port}`)
    connectDB()
})

