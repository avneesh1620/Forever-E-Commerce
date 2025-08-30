import express from 'express'
import { addCart, getUserCart, updateCart } from '../Controllers/cartController.js'
import { userAuth } from '../Middleware/userAuth.js'

const router = express.Router()

router.post('/get', userAuth, getUserCart)
router.post('/add', userAuth, addCart)
router.post('/update', userAuth, updateCart)

export default router