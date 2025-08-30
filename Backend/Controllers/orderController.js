import Order from '../Models/orderModel.js'  


//API for placing order using COD method
export const placeOrder = async(req, res) => {
    try {
        
        const {userId, items, amount, address} = req.body

        const orderData = {
            userId,
            items,
            amount,
            address,
            paymentMethod: "COD",
            payment: false,
            date: Date.now()
        }

        const newOrder = new Order(orderData)

        await newOrder.save()

        await Order.findByIdAndUpdate(userId, {cartData:{}})

        res.json({
            success: true,
            message: "Order Placed Successfully"
        })

    } catch (error) {
        res.json({
            success: false,
            message: error.message,
        })
    }
} 



//API for placing order using Stripe
export const placeOrderStripe = async(req, res) => {

}




//API for placing order using Razorpay method
export const placeOrderRazorpay = async(req, res) => {

}



//API for all Orders Data for Admin panel
export const allOrders = async(req, res) => {
    try {
        const orders = await Order.find({})

        res.json({
            success: true,
            orders,
        })
    } catch (error) {
        res.json({
            success: false,
            message: error.message,
        })
    }
}




//API to show Orders on Frontend
export const userOrder = async(req, res) => {
    try {
        const {userId} = req.body
        
        const orders = await Order.find({userId})

        res.json({
            success: true,
            orders,
        })
    } catch (error) {
        res.json({
            success: false,
            message: error.message,
        })   
    }
}




//API to update order status
export const updateStatus = async(req, res) => {
    try {
        
        const {orderId, status} = req.body

        await Order.findByIdAndUpdate(orderId, { status })

        res.json({
            success: true,
            message: "Status Updated",
        })

    } catch (error) {
        res.json({
            success: false,
            message: error.message,
        })  
    }
}