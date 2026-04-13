'use client'
import React from 'react'
import SubTotal from './shared/SubTotal'
import { useAppDispatch, useAppSelector } from '@/lib/supabase/hooks/redux';
import { getCart } from '@/Redux/CartSlice';
import { useRouter } from 'next/navigation';


const ProceedToBuy = ({totalitems, subtotal}:{totalitems:any, subtotal:any}) => {
   const router  = useRouter()
  return (
    <div>
      <div className='w-[75%] border border-gray-300 p-2 h-fit'>
        <p><span className='text-[#43593a] text-[15.5px]'>Your order is eligible for Free Delivery.</span> Choose Free Delivery option at checkout</p>
        <SubTotal left={true} totalitems={totalitems} subtotal={subtotal}/>
        <button className='border border-transparent rounded-2xl px-17 py-1 mt-5 bg-[#fed813]'
        onClick={()=>{
          router.push('/checkout')
        }}>Proceed to buy</button>
      </div>
      
    </div>
  )
}

export default ProceedToBuy
