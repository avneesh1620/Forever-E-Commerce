import User from '../Models/userModel.js'



//API to add product to the Cart
export const addCart = async(req, res) => {
    try {
        const {userId, itemId, size } = req.body

        const userData = await User.findById(userId)
        let cartData = await userData.cartData

        if(cartData[itemId]){
            if(cartData[itemId][size]){
                cartData[itemId][size] += 1
            }else{
                cartData[itemId][size] = 1
            }
        }else{
            cartData[itemId] = {}
            cartData[itemId][size] = 1
        }

        await User.findByIdAndUpdate(userId, {cartData})

        res.json({
            success: true,
            message: "Added to Cart",
        })
    } catch (error) {
        res.json({
            success: false,
            message: error.message,
        })
    }
}   



//API to update the user cart
export const updateCart = async(req, res) => {
    try {
        const {userId, itemId, size, quantity } = req.body

        const userData = await User.findById(userId)
        let cartData = await userData.cartData

        cartData[itemId][size] = quantity
        
        await User.findByIdAndUpdate(userId, {cartData})
        
        res.json({
            success: true,
            message: "Cart Updated",
        })
    } catch (error) {
        res.json({
            success: false,
            message: error.message,
        })
    }
}



//API to get the User Cart
export const getUserCart = async(req, res) => {
    try {
        const {userId} = req.body

        const userData = await User.findById(userId)
        let cartData = await userData.cartData

        res.json({
            success: true,
            cartData,
        })
    } catch (error) {
        res.json({
            success: false,
            message: error.message,
        })
    }   
}



