import React, { useContext, useState } from 'react'
import Title from '../Components/Title'
import CartTotal from '../Components/CartTotal'
import { assets } from '../assets/assets'
import { ShopContext } from '../Context/ShopContext'
import { toast } from 'react-toastify'
import axios from 'axios'

const PlaceOrder = () => {

  const{navigate, backendUrl, token, cartItems, setCartItems, getCartAmount, delivery_fee, products} = useContext(ShopContext)

  const [method, setMethod] = useState('cod')

  const [formData, setFormData] = useState({
    firstName:'',
    lastName:'',
    email:'',
    street:'',
    city:'',
    state:'',
    zipcode:'',
    country:'',
    phone:''
  })

  const onChangeHandler = (e) => {
    const name = e.target.name
    const value = e.target.value

    setFormData(data => ({...data,[name]:value}))
  }

  const onSubmitHandler = async(e) => {
      e.preventDefault()

      try {
        
        let orderItems = []

        for(const items in cartItems){
          for(const item in cartItems[items]){
            if(cartItems[items][item] > 0){
                const itemInfo = structuredClone(products.find(product => product._id === items))
                if(itemInfo){
                  itemInfo.size = item
                  itemInfo.quantity = cartItems[items][item]
                  orderItems.push(itemInfo)
                }
            }
          }
        }

        let orderData = {
          address: formData,
          items: orderItems,
          amount: getCartAmount() + delivery_fee
        }

        switch(method){
          //API call for COD

          case 'cod':
            const response = await axios.post(backendUrl + '/api/order/place', orderData, {headers: {token}})
            console.log(response.data);
            if(response.data.success){
              toast.success("Order Placed Successfully")
              setCartItems({})
              navigate('/order')
            }else{
              toast.error("Something Went Wrong")
            }
            break;

          default:
            break;
        }

      } catch (error) {
        
      }
  }



  return (
    <form onSubmit={onSubmitHandler} className='flex flex-col sm:flex-row justify-between gap-4 pt-5 sm:pt-14 min-h-[80vh] border-t'>
      {/* Left Side */}
      <div className='flex flex-col gap-4 w-full sm:max-w-[480px]'>
        <div className='text-xl sm:text-2xl my-3'>
          <Title text1={'DELIVERY'} text2={'INFORMATION'} />
        </div>
        <div className='flex gap-3'>
          <input type="text" className='border border-gray-300 rounded py-1.5 px-3.5 w-full' onChange={onChangeHandler} value={formData.firstName} name='firstName' placeholder='First Name' required />
          <input type="text" className='border border-gray-300 rounded py-1.5 px-3.5 w-full' onChange={onChangeHandler} value={formData.lastName} name='lastName' placeholder='Last Name' required />
        </div>
        <input type="email" className='border border-gray-300 rounded py-1.5 px-3.5 w-full' onChange={onChangeHandler} value={formData.email} name='email' placeholder='Email Address' required />
        <input type="text" className='border border-gray-300 rounded py-1.5 px-3.5 w-full' onChange={onChangeHandler} value={formData.street} name='street' placeholder='Street' required />
        <div className='flex gap-3'>
          <input type="text" className='border border-gray-300 rounded py-1.5 px-3.5 w-full' onChange={onChangeHandler} value={formData.city} name='city' placeholder='City'  required/>
          <input type="text" className='border border-gray-300 rounded py-1.5 px-3.5 w-full' onChange={onChangeHandler} value={formData.state} name='state' placeholder='State' required />
        </div>
        <div className='flex gap-3'>
          <input type="number" className='border border-gray-300 rounded py-1.5 px-3.5 w-full' onChange={onChangeHandler} value={formData.zipcode} name='zipcode' placeholder='Zipcode' required />
          <input type="text" className='border border-gray-300 rounded py-1.5 px-3.5 w-full' onChange={onChangeHandler} value={formData.country} name='country' placeholder='Country' required />
        </div>
        <input type="number" className='border border-gray-300 rounded py-1.5 px-3.5 w-full' onChange={onChangeHandler} value={formData.phone} name='phone' placeholder='Phone Number' required />
      </div>

      {/* Right Side */}
      <div className='mt-8'>
        <div className='mt-8 min-w-80'>
          <CartTotal />
        </div>

        <div className='mt-12'>
          <Title text1={'PAYMENT'} text2={'METHOD'} />
          {/* select paymet method  */}
          <div className='flex gap-3 flex-col lg:flex-row'>
            <div onClick={() => setMethod('stripe')} className='flex items-center gap-3 border p-2 px-3 cursor-pointer'>
              <p className={`min-w-3.5 h-3.5 border border-gray-400 rounded-full ${method === 'stripe' ? 'bg-green-400' : ''}`}></p>
              <img src={assets.stripe_logo} className='h-5 mx-4' alt="" />
            </div>
            <div onClick={() => setMethod('razorpay')} className='flex items-center gap-3 border p-2 px-3 cursor-pointer'>
              <p className={`min-w-3.5 h-3.5 border border-gray-400 rounded-full ${method === 'razorpay' ? 'bg-green-400' : ''}`}></p>
              <img src={assets.razorpay_logo} className='h-5 mx-4' alt="" />
            </div>
            <div onClick={() => setMethod('cod')} className='flex items-center gap-3 border p-2 px-3 cursor-pointer'>
              <p className={`min-w-3.5 h-3.5 border border-gray-400 rounded-full ${method === 'cod' ? 'bg-green-400' : ''}`}></p>
              <p className='text-gray-500 text-sm mx-4 font-medium'>CASH ON DELIVERY</p>
            </div>
          </div>

          <div className='w-full text-end mt-8'>
              <button type='submit' className='bg-black text-white py-3 text-sm px-16 cursor-pointer'>PLACE ORDER</button>
          </div>

        </div>
      </div>
    </form>
  )
}

export default PlaceOrder