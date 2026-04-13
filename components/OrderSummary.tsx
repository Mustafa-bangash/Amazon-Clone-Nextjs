import { useAppSelector } from '@/lib/supabase/hooks/redux'
import { supabase } from '@/lib/supabase/products'
import { getCart } from '@/Redux/CartSlice'
import { loadStripe } from '@stripe/stripe-js'
import axios from 'axios'
import React from 'react'

const stripePromise = loadStripe(process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY!)
const OrderSummary = () => {
    const cart = useAppSelector(getCart)
    const createStripeSession = async ()=>{
        const {data:{user}} = await supabase.auth.getUser();
        const stripe = await stripePromise;

        const checkoutsSession = await axios.post('/api/checkout-sessions',{
            items:cart,
            email:user?.email
        })

        console.log(checkoutsSession.data)
         window.location.href = checkoutsSession.data.url;
        
    }
  return (
    <div>
      <h1 className='font-extrabold text-[17px]'>Order Summary</h1>
      <div>
        <div className='flex justify-between'>
            <p>items</p>
            <p>32323</p>
        </div>
        <div className='flex justify-between'>
            <p>Delivery</p>
            <p>32323</p>
        </div>
        <div className='flex justify-between items-center'>
            <p>Total</p>
            <p>32323</p>
        </div>
        <div className='flex justify-between'>
            <p>Promotion Applied</p>
            <p>32323</p>
        </div>
        <div className='flex justify-between border-t border-gray-300 border-b py-3 text-xl font-bold'>
            <p>Order Total</p>
            <p>32323</p>
        </div>
        <button
        onClick={createStripeSession} className='rounded-sm bg-amber-300 px-4 p-2 font-bold ml-4 mt-2'>Place your order now </button>
      </div>
    </div>
  )
}

export default OrderSummary
