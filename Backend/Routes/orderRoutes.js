import express from 'express'
import { allOrders, placeOrder, placeOrderRazorpay, placeOrderStripe, updateStatus, userOrder } from '../Controllers/orderController.js'
import { adminAuth } from '../Middleware/adminAuth.js'
import { userAuth } from '../Middleware/userAuth.js'

const router = express.Router()

//Admin Features
router.post('/list', adminAuth, allOrders)
router.post('/status', adminAuth, updateStatus)

//Payment Features
router.post('/place', userAuth, placeOrder)
router.post('/stripe', userAuth, placeOrderStripe)
router.post('/razorpay', userAuth, placeOrderRazorpay)

//User Feature
router.post('/userorders', userAuth, userOrder)


export default router